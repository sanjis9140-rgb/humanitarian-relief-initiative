import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import donationsRouter from './routes/donations.js'
import adminRouter from './routes/admin.js'

dotenv.config()

// Fail fast with a clear message rather than crashing later with a cryptic
// error the first time a route touches the database or signs a token.
const REQUIRED_ENV_VARS = ['DATABASE_URL', 'JWT_SECRET']
const missingEnvVars = REQUIRED_ENV_VARS.filter((key) => !process.env[key])
if (missingEnvVars.length > 0) {
  console.error(
    `Missing required environment variable(s): ${missingEnvVars.join(', ')}. ` +
      'Copy .env.example to .env and fill these in before starting the server.'
  )
  process.exit(1)
}

const app = express()

// The app is expected to run behind a platform reverse proxy in production
// (Render/Railway/Fly/etc.). Without this, express-rate-limit and req.ip
// would see the proxy's IP for every request instead of the real client IP.
app.set('trust proxy', 1)

app.use(helmet())

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())

app.use(
  cors({
    origin: allowedOrigins,
    credentials: false
  })
)
app.use(express.json({ limit: '50kb' }))

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/donations', donationsRouter)
app.use('/api/admin', adminRouter)

// Generic error handler - never leak internals to the client.
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'অপ্রত্যাশিত সার্ভার ত্রুটি।' })
})

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`API server running on port ${port}`)
})
