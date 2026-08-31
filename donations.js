import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { pool } from '../db/pool.js'
import { validateDonationInput } from '../utils/validate.js'

const router = Router()

// Limit donation submissions to reduce spam/abuse of the manual-payment form.
const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।' }
})

function toApiShape(row) {
  return {
    id: row.id,
    name: row.name,
    mobile: row.mobile,
    amount: row.amount,
    paymentMethod: row.payment_method,
    transactionId: row.transaction_id,
    status: row.status,
    createdAt: row.created_at,
    verifiedAt: row.verified_at
  }
}

router.post('/', submitLimiter, async (req, res) => {
  const { errors, value } = validateDonationInput(req.body)
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'ইনপুট সঠিক নয়।', errors })
  }

  try {
    // Prevent the same transaction ID from being submitted more than once,
    // since a single mobile-banking transaction should map to one donation record.
    const existing = await pool.query(
      'SELECT id FROM donations WHERE transaction_id = $1',
      [value.transactionId]
    )
    if (existing.rows.length > 0) {
      return res.status(409).json({
        message: 'এই Transaction ID দিয়ে ইতিমধ্যে একটি অনুদান জমা দেওয়া হয়েছে।'
      })
    }

    const result = await pool.query(
      `INSERT INTO donations (name, mobile, amount, payment_method, transaction_id, status)
       VALUES ($1, $2, $3, $4, $5, 'pending')
       RETURNING *`,
      [value.name, value.mobile, value.amount, value.paymentMethod, value.transactionId]
    )

    res.status(201).json(toApiShape(result.rows[0]))
  } catch (err) {
    // 23505 = unique_violation. The pre-check above already catches the
    // common case, but a second submission can still race it between the
    // check and the insert; the DB-level UNIQUE constraint is the real
    // guarantee, so translate it into the same friendly message here.
    if (err.code === '23505') {
      return res.status(409).json({
        message: 'এই Transaction ID দিয়ে ইতিমধ্যে একটি অনুদান জমা দেওয়া হয়েছে।'
      })
    }
    console.error('Failed to create donation:', err)
    res.status(500).json({ message: 'সার্ভার ত্রুটি। পরে আবার চেষ্টা করুন।' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM donations WHERE id = $1', [req.params.id])
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'অনুদান পাওয়া যায়নি।' })
    }
    res.json(toApiShape(result.rows[0]))
  } catch (err) {
    console.error('Failed to fetch donation:', err)
    res.status(500).json({ message: 'সার্ভার ত্রুটি।' })
  }
})

export default router
