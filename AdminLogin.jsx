import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, setAdminToken } from '../api'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/admin/login', { username, password })
      setAdminToken(res.data.token)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err?.response?.data?.message || 'লগইন ব্যর্থ হয়েছে।')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="max-w-sm mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display text-2xl text-ink-800 mb-6 text-center">Admin Login</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-card shadow-soft p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-ink-200 px-4 py-2.5"
            autoComplete="username"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-ink-200 px-4 py-2.5"
            autoComplete="current-password"
            required
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-ink-600 hover:bg-ink-700 disabled:opacity-60 text-white font-medium py-2.5 transition-colors"
        >
          {loading ? 'লগইন হচ্ছে...' : 'Login'}
        </button>
      </form>
    </section>
  )
}
