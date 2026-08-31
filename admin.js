import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import { pool } from '../db/pool.js'
import { requireAdmin } from '../middleware/adminAuth.js'

const router = Router()

// A validly-shaped bcrypt hash of an arbitrary value, generated once at
// startup. Used to equalize response time when the username doesn't exist,
// so login timing can't be used to enumerate valid admin usernames. Using a
// hand-typed placeholder string here previously caused bcrypt to throw on
// malformed input, which leaked the "user doesn't exist" case as a 500
// instead of a 401 - hashing a real value guarantees a valid format.
const DUMMY_HASH = bcrypt.hashSync('no-such-admin-account', 12)

const loginLimiter = rateLimit({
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

router.post('/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body || {}
  if (!username || !password) {
    return res.status(400).json({ message: 'ইউজারনেম ও পাসওয়ার্ড প্রয়োজন।' })
  }

  try {
    const result = await pool.query('SELECT * FROM admins WHERE username = $1', [username])
    const admin = result.rows[0]
    // Compare against a dummy hash when the user doesn't exist, to avoid
    // leaking valid usernames via response timing.
    const hashToCheck = admin ? admin.password_hash : DUMMY_HASH
    const ok = await bcrypt.compare(password, hashToCheck)

    if (!admin || !ok) {
      return res.status(401).json({ message: 'ইউজারনেম বা পাসওয়ার্ড সঠিক নয়।' })
    }

    const token = jwt.sign({ sub: admin.id, username: admin.username }, process.env.JWT_SECRET, {
      expiresIn: '8h'
    })
    res.json({ token })
  } catch (err) {
    console.error('Admin login failed:', err)
    res.status(500).json({ message: 'সার্ভার ত্রুটি।' })
  }
})

router.use(requireAdmin)

router.get('/stats', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COALESCE(SUM(amount) FILTER (WHERE status = 'verified'), 0) AS total_amount,
        COUNT(*) AS total_count,
        COUNT(*) FILTER (WHERE status = 'pending') AS pending_count,
        COUNT(*) FILTER (WHERE status = 'verified') AS verified_count,
        COUNT(*) FILTER (WHERE status = 'rejected') AS rejected_count
      FROM donations
    `)
    const row = result.rows[0]
    res.json({
      totalAmount: row.total_amount,
      totalCount: Number(row.total_count),
      pendingCount: Number(row.pending_count),
      verifiedCount: Number(row.verified_count),
      rejectedCount: Number(row.rejected_count)
    })
  } catch (err) {
    console.error('Failed to load stats:', err)
    res.status(500).json({ message: 'সার্ভার ত্রুটি।' })
  }
})

router.get('/donations', async (req, res) => {
  const { q, status } = req.query
  const conditions = []
  const params = []

  if (status && status !== 'all') {
    params.push(status)
    conditions.push(`status = $${params.length}`)
  }
  if (q) {
    params.push(`%${q}%`)
    const idx = params.length
    conditions.push(`(name ILIKE $${idx} OR mobile ILIKE $${idx} OR transaction_id ILIKE $${idx})`)
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''

  try {
    const result = await pool.query(
      `SELECT * FROM donations ${where} ORDER BY created_at DESC LIMIT 500`,
      params
    )
    res.json(result.rows.map(toApiShape))
  } catch (err) {
    console.error('Failed to list donations:', err)
    res.status(500).json({ message: 'সার্ভার ত্রুটি।' })
  }
})

router.patch('/donations/:id', async (req, res) => {
  const { status } = req.body || {}
  if (!['verified', 'rejected'].includes(status)) {
    return res.status(400).json({ message: 'সঠিক status প্রয়োজন।' })
  }

  try {
    const result = await pool.query(
      `UPDATE donations
       SET status = $1, verified_at = CASE WHEN $1 = 'verified' THEN now() ELSE verified_at END
       WHERE id = $2
       RETURNING *`,
      [status, req.params.id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'অনুদান পাওয়া যায়নি।' })
    }
    res.json(toApiShape(result.rows[0]))
  } catch (err) {
    console.error('Failed to update donation:', err)
    res.status(500).json({ message: 'সার্ভার ত্রুটি।' })
  }
})

router.get('/donations/export', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM donations ORDER BY created_at DESC')
    const header = 'id,name,mobile,amount,payment_method,transaction_id,status,created_at,verified_at'
    // Guard against CSV/formula injection: if a donor-supplied field (name,
    // transaction ID) starts with =, +, -, or @, spreadsheet apps like Excel
    // or Google Sheets can interpret it as a formula when the file is
    // opened. Prefixing such values with a tab neutralizes that without
    // changing how the value reads.
    const neutralizeFormula = (s) => (/^[=+\-@]/.test(s) ? `\t${s}` : s)
    const escape = (v) => `"${neutralizeFormula(String(v ?? '')).replace(/"/g, '""')}"`
    const lines = result.rows.map((r) =>
      [r.id, r.name, r.mobile, r.amount, r.payment_method, r.transaction_id, r.status, r.created_at, r.verified_at]
        .map(escape)
        .join(',')
    )
    const csv = [header, ...lines].join('\n')

    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Content-Disposition', 'attachment; filename="donations.csv"')
    res.send('\uFEFF' + csv) // BOM so Bengali text opens correctly in Excel
  } catch (err) {
    console.error('Failed to export donations:', err)
    res.status(500).json({ message: 'সার্ভার ত্রুটি।' })
  }
})

export default router
