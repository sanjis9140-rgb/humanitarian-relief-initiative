import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
})

// Without this listener, an idle client that loses its connection (network
// blip, DB restart) emits an 'error' event with no listener attached, which
// crashes the whole Node process. Logging it keeps the server alive; the
// pool creates a fresh connection on the next query.
pool.on('error', (err) => {
  console.error('Unexpected error on idle database client:', err)
})
