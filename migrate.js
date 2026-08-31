import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import { pool } from './pool.js'

dotenv.config()

const SCHEMA = `
CREATE TABLE IF NOT EXISTS donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  payment_method TEXT NOT NULL CHECK (payment_method IN ('bKash', 'Nagad')),
  transaction_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  verified_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_donations_status ON donations(status);
-- transaction_id already has an index from the UNIQUE constraint above.

CREATE TABLE IF NOT EXISTS admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
`

async function migrate() {
  const client = await pool.connect()
  try {
    // gen_random_uuid() requires pgcrypto (Supabase enables this by default)
    await client.query('CREATE EXTENSION IF NOT EXISTS pgcrypto;')
    await client.query(SCHEMA)

    // If the donations table already existed from an earlier version of this
    // schema (before transaction_id was made UNIQUE), add the constraint now
    // so re-running the migration also protects existing deployments.
    await client.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'donations_transaction_id_key'
        ) THEN
          ALTER TABLE donations ADD CONSTRAINT donations_transaction_id_key UNIQUE (transaction_id);
        END IF;
      END $$;
    `)

    const { rows } = await client.query('SELECT COUNT(*)::int AS count FROM admins')
    if (rows[0].count === 0) {
      const username = process.env.ADMIN_USERNAME || 'admin'
      const password = process.env.ADMIN_PASSWORD || 'change-this-strong-password'
      const hash = await bcrypt.hash(password, 12)
      await client.query(
        'INSERT INTO admins (username, password_hash) VALUES ($1, $2)',
        [username, hash]
      )
      console.log(`Seeded initial admin account "${username}". Change this password after first login.`)
    }

    console.log('Migration complete.')
  } finally {
    client.release()
    await pool.end()
  }
}

migrate().catch((err) => {
  console.error('Migration failed:', err)
  process.exit(1)
})
