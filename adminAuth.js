import jwt from 'jsonwebtoken'

export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || ''
  const tokenFromHeader = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null
  const token = tokenFromHeader || req.query.token

  if (!token) {
    return res.status(401).json({ message: 'অনুমোদন প্রয়োজন। অনুগ্রহ করে লগইন করুন।' })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.admin = payload
    next()
  } catch {
    return res.status(401).json({ message: 'সেশন মেয়াদোত্তীর্ণ। আবার লগইন করুন।' })
  }
}
