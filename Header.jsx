import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const navLinks = [
  { to: '/about', label: 'উদ্যোগ সম্পর্কে' },
  { to: '/how-it-helps', label: 'সহায়তা যেভাবে কাজ করে' },
  { to: '/transparency', label: 'স্বচ্ছতা' },
  { to: '/faq', label: 'জিজ্ঞাসা' },
  { to: '/contact', label: 'যোগাযোগ' }
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 bg-sand-50/95 backdrop-blur border-b border-ink-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#213A5F" />
              <path d="M32 14 C24 22 16 28 16 38 C16 47 23 52 32 52 C41 52 48 47 48 38 C48 28 40 22 32 14 Z" fill="none" stroke="#D96B25" strokeWidth="3.5" />
              <circle cx="32" cy="37" r="6" fill="#D96B25" />
            </svg>
            <span className="font-display text-lg text-ink-700 leading-tight">
              মানবিক সহায়তা উদ্যোগ
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-ink-600 hover:text-ink-800 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/donate')}
              className="hidden sm:inline-flex items-center rounded-full bg-ember-600 hover:bg-ember-700 text-white text-sm font-medium px-5 py-2 shadow-soft transition-colors"
            >
              দান করুন
            </button>

            <button
              aria-label="মেনু খুলুন"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg hover:bg-ink-100 transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#213A5F" strokeWidth="2">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-100 bg-sand-50">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-ink-700 border-b border-ink-100/70 last:border-none"
              >
                {l.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setOpen(false)
                navigate('/donate')
              }}
              className="mt-3 mb-2 rounded-full bg-ember-600 active:bg-ember-700 text-white text-sm font-medium px-5 py-2.5"
            >
              দান করুন
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
