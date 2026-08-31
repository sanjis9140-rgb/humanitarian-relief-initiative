const BD_MOBILE_RE = /^01[3-9]\d{8}$/

export function validateDonationInput(body) {
  const errors = {}
  const name = String(body.name || '').trim()
  const mobile = String(body.mobile || '').trim()
  const amount = Number(body.amount)
  const paymentMethod = String(body.paymentMethod || '').trim()
  const transactionId = String(body.transactionId || '').trim()

  if (name.length < 2 || name.length > 100) errors.name = 'সঠিক নাম প্রয়োজন।'
  if (!BD_MOBILE_RE.test(mobile)) errors.mobile = 'সঠিক মোবাইল নম্বর প্রয়োজন।'
  if (!Number.isFinite(amount) || amount < 10 || amount > 1000000) errors.amount = 'সঠিক পরিমাণ প্রয়োজন।'
  if (!['bKash', 'Nagad'].includes(paymentMethod)) errors.paymentMethod = 'সঠিক পেমেন্ট পদ্ধতি প্রয়োজন।'
  if (transactionId.length < 3 || transactionId.length > 60)
    errors.transactionId = 'সঠিক Transaction ID প্রয়োজন।'

  // Basic sanitization: strip control characters. HTML is never rendered
  // unescaped since the frontend uses React, but we normalize anyway.
  const clean = (v) => v.replace(/[\u0000-\u001F\u007F<>]/g, '')

  return {
    errors,
    value: {
      name: clean(name),
      mobile: clean(mobile),
      amount,
      paymentMethod,
      transactionId: clean(transactionId)
    }
  }
}
