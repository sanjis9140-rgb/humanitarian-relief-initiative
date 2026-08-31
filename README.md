# মানবিক সহায়তা উদ্যোগ (Humanitarian Relief Initiative)

A Bengali-language donation website for an informal, personal humanitarian relief
initiative. The site clearly discloses that it is **not** a registered NGO,
foundation, or government body, and every manual (bKash/Nagad) payment is stored
as **"Pending Verification"** until an admin manually confirms it — nothing is
auto-marked as successful.

## Project structure

```
humanitarian-relief/
├── frontend/   React + Vite + Tailwind (all pages, donation form, admin UI)
└── backend/    Node.js + Express + PostgreSQL (API, admin auth, CSV export)
```

## 1. Run the project locally

### Backend

```bash
cd backend
cp .env.example .env     # then edit .env, see "Environment variables" below
npm install
npm run migrate          # creates tables + seeds the initial admin account
npm run dev               # starts API on http://localhost:4000
```

### Frontend

```bash
cd frontend
npm install
npm run dev               # starts site on http://localhost:5173
```

In development, Vite proxies `/api/*` requests to `http://localhost:4000`
automatically (see `frontend/vite.config.js`), so no extra config is needed
locally.

## 2. Configure the database

This project targets PostgreSQL, and works well with [Supabase](https://supabase.com)
(free tier is enough to start):

1. Create a Supabase project (or any PostgreSQL 14+ instance).
2. Copy the connection string into `backend/.env` as `DATABASE_URL`.
   - Supabase connection strings need `DATABASE_SSL=true`.
3. Run `npm run migrate` from `backend/` once — this creates the `donations`
   and `admins` tables (with a `UNIQUE` constraint on `transaction_id`) and
   seeds one admin account from `ADMIN_USERNAME` / `ADMIN_PASSWORD` in your
   `.env` file (only if the `admins` table is empty). It's safe to re-run
   this command; it only creates what's missing.
4. **Log in as admin and treat the seed password as temporary** — there is no
   in-app "change password" screen yet; to change it, generate a new bcrypt
   hash and update the `admins` table directly, or re-run a small script.

Donation table fields: `id, name, mobile, amount, payment_method,
transaction_id, status (pending/verified/rejected), created_at, verified_at`.

## 3. Environment variables

### `backend/.env`

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL/Supabase connection string |
| `DATABASE_SSL` | `true` for Supabase, `false` for local Postgres without SSL |
| `JWT_SECRET` | Long random string used to sign admin login sessions |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Used once, to seed the first admin account |
| `PORT` | API port (default `4000`) |
| `CORS_ORIGIN` | Comma-separated list of allowed frontend origins |

### `frontend/.env`

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Full URL of the deployed backend API (e.g. `https://api.yourdomain.com/api`). Leave unset for local dev. |

**Never commit real `.env` files.** Only `.env.example` files are meant to be
checked into version control.

## 4. Donation flow (what was tested)

1. Donor fills the form → client-side validation (name, valid BD mobile
   number, amount, transaction ID).
2. Submission hits `POST /api/donations` → server re-validates everything
   (never trusts the client), rejects duplicate transaction IDs, and stores
   the record with `status = 'pending'`.
3. Donor is redirected to `/donation-confirmation/:id`, which shows the
   submitted details and the current status pulled live from the database —
   it never claims "verified" on its own.
4. An admin logs in at `/admin/login`, reviews pending donations on
   `/admin/dashboard`, and clicks **Verify** or **Reject**. Only then does the
   status change; `verified_at` is stamped server-side.
5. Admin can search/filter by name, mobile, transaction ID, or status, and
   export the full table as CSV (Bengali-safe encoding).

## 5. Deploying

A simple, low-cost path:

- **Backend**: deploy `backend/` to Render, Railway, or Fly.io (any Node
  host). Set the environment variables from the table above in that
  platform's dashboard/secrets manager — never in code. Run `npm run migrate`
  once after the first deploy (most platforms let you run a one-off command,
  or you can run it locally pointed at the production `DATABASE_URL`).
- **Frontend**: deploy `frontend/` to Vercel or Netlify. Set
  `VITE_API_BASE_URL` to your deployed backend's public URL in that
  platform's environment variable settings, then trigger a build
  (`npm run build`, output in `frontend/dist`).
- **Database**: Supabase's hosted Postgres works out of the box; just point
  `DATABASE_URL` at it.
- Update `CORS_ORIGIN` on the backend to your live frontend domain once it's
  deployed.

## 6. Replacing placeholder images

The hero image on the homepage currently loads a stock photo from Unsplash
for demonstration. Before going live:

- Replace the `src` in `frontend/src/pages/Home.jsx` with your own licensed
  or original photography.
- Replace `frontend/public/favicon.svg` with your own mark if you want a
  different one (the current one is an original, simple design — not copied
  from any existing organization).

## Security notes

- Admin passwords are hashed with bcrypt; plaintext passwords are never
  stored.
- The app never asks for or stores bKash/Nagad PIN, OTP, or passwords —
  only a donor-submitted Transaction ID, which is normal for manual
  verification.
- All donation and admin inputs are validated and sanitized server-side,
  independent of the frontend.
- Public donation submission and admin login are both rate-limited, and the
  server trusts the platform's reverse proxy (`trust proxy`) so rate limiting
  sees the real client IP in production, not the proxy's.
- `transaction_id` has a database-level `UNIQUE` constraint, so a duplicate
  submission is rejected even under concurrent requests, not just by the
  pre-check in the route handler.
- Admin login compares against a validly-generated dummy bcrypt hash when a
  username doesn't exist, so response time and status code don't reveal
  which usernames are valid.
- The server refuses to start if `DATABASE_URL` or `JWT_SECRET` is missing,
  with a clear error message, instead of failing unpredictably later.
- `helmet` sets standard security headers (e.g. disabling MIME sniffing,
  hiding the `X-Powered-By` header).
- CSV export neutralizes values that start with `=`, `+`, `-`, or `@` so a
  donor-supplied name or transaction ID can't be interpreted as a formula
  when the file is opened in Excel or Google Sheets ("CSV injection").
- Database credentials and JWT secrets are read only from environment
  variables, never hard-coded or exposed to the frontend.
- No fabricated statistics, testimonials, certificates, or registration
  numbers are included anywhere in the copy.

## Accessibility notes

- The donation CTA color was checked against WCAG contrast requirements: the
  originally-specified lighter orange (`#D96B25`) only reaches ~3.45:1
  against white text, below the 4.5:1 AA minimum for normal-size text. The
  default CTA color is now a darker shade (`#B8551B`, ~4.8:1) with an even
  darker hover/active state, keeping the same warm-orange identity while
  passing AA.
- Visible keyboard focus rings, and `prefers-reduced-motion` support, are
  already in `index.css`.
