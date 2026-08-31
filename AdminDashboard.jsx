import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, getAdminToken, clearAdminToken } from '../api'

const STATUS_TABS = [
  { key: 'all', label: 'সব' },
  { key: 'pending', label: 'Pending' },
  { key: 'verified', label: 'Verified' },
  { key: 'rejected', label: 'Rejected' }
]

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [donations, setDonations] = useState([])
  const [stats, setStats] = useState(null)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [listRes, statsRes] = await Promise.all([
        api.get('/admin/donations', { params: { q: query, status } }),
        api.get('/admin/stats')
      ])
      setDonations(listRes.data)
      setStats(statsRes.data)
    } catch (err) {
      if (err?.response?.status === 401) {
        clearAdminToken()
        navigate('/admin/login')
      } else {
        setError('তথ্য লোড করা যায়নি।')
      }
    } finally {
      setLoading(false)
    }
  }, [query, status, navigate])

  useEffect(() => {
    if (!getAdminToken()) {
      navigate('/admin/login')
      return
    }
    load()
  }, [load, navigate])

  async function updateStatus(id, newStatus) {
    try {
      await api.patch(`/admin/donations/${id}`, { status: newStatus })
      load()
    } catch {
      setError('স্ট্যাটাস আপডেট করা যায়নি।')
    }
  }

  function exportCsv() {
    window.open(`${api.defaults.baseURL}/admin/donations/export?token=${getAdminToken()}`, '_blank')
  }

  function logout() {
    clearAdminToken()
    navigate('/admin/login')
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-2xl text-ink-800">Admin Dashboard</h1>
        <button onClick={logout} className="text-sm text-ink-500 underline">
          Logout
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <StatCard label="মোট অনুদান" value={`৳${Number(stats.totalAmount).toLocaleString('bn-BD')}`} />
          <StatCard label="মোট সংখ্যা" value={stats.totalCount} />
          <StatCard label="Pending" value={stats.pendingCount} />
          <StatCard label="Verified" value={stats.verifiedCount} />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="নাম, মোবাইল বা Transaction ID খুঁজুন"
          className="flex-1 rounded-lg border border-ink-200 px-4 py-2.5"
        />
        <div className="flex gap-2 overflow-x-auto">
          {STATUS_TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setStatus(t.key)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap border ${
                status === t.key ? 'bg-ink-600 text-white border-ink-600' : 'border-ink-200 text-ink-600'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          onClick={exportCsv}
          className="rounded-lg bg-ink-100 text-ink-700 px-4 py-2.5 text-sm font-medium whitespace-nowrap"
        >
          Export CSV
        </button>
      </div>

      {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
      {loading ? (
        <p className="text-ink-400 text-sm">লোড হচ্ছে...</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-card shadow-soft">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-right text-ink-500 border-b border-ink-100">
                <th className="px-4 py-3 font-medium">নাম</th>
                <th className="px-4 py-3 font-medium">মোবাইল</th>
                <th className="px-4 py-3 font-medium">পরিমাণ</th>
                <th className="px-4 py-3 font-medium">Method</th>
                <th className="px-4 py-3 font-medium">Transaction ID</th>
                <th className="px-4 py-3 font-medium">সময়</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((d) => (
                <tr key={d.id} className="border-b border-ink-50 last:border-none">
                  <td className="px-4 py-3">{d.name}</td>
                  <td className="px-4 py-3">{d.mobile}</td>
                  <td className="px-4 py-3">৳{Number(d.amount).toLocaleString('bn-BD')}</td>
                  <td className="px-4 py-3">{d.paymentMethod}</td>
                  <td className="px-4 py-3">{d.transactionId}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(d.createdAt).toLocaleString('bn-BD')}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-ink-50">{d.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    {d.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateStatus(d.id, 'verified')}
                          className="text-xs px-3 py-1.5 rounded-full bg-green-600 text-white"
                        >
                          Verify
                        </button>
                        <button
                          onClick={() => updateStatus(d.id, 'rejected')}
                          className="text-xs px-3 py-1.5 rounded-full bg-red-100 text-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-ink-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
              {donations.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-ink-400">
                    কোনো তথ্য পাওয়া যায়নি।
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white rounded-card shadow-soft p-4 text-center">
      <div className="text-xl font-semibold text-ink-800">{value}</div>
      <div className="text-xs text-ink-500 mt-1">{label}</div>
    </div>
  )
}
