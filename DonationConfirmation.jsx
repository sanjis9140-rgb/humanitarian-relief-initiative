import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api'

const STATUS_LABEL = {
  pending: 'যাচাইয়ের অপেক্ষায় (Pending Verification)',
  verified: 'যাচাইকৃত (Verified)',
  rejected: 'বাতিল করা হয়েছে (Rejected)'
}

const STATUS_STYLE = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  verified: 'bg-green-50 text-green-700 border-green-200',
  rejected: 'bg-red-50 text-red-700 border-red-200'
}

export default function DonationConfirmation() {
  const { id } = useParams()
  const [donation, setDonation] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await api.get(`/donations/${id}`)
        if (!cancelled) setDonation(res.data)
      } catch (err) {
        if (!cancelled) setError('অনুদানের তথ্য পাওয়া যায়নি।')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [id])

  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-14">
      <div className="bg-white rounded-card shadow-soft p-6 sm:p-8">
        <h1 className="font-display text-xl sm:text-2xl text-ink-800 mb-2 text-center">
          আপনার অনুদানের তথ্য সফলভাবে জমা হয়েছে।
        </h1>
        <p className="text-sm text-ink-600 text-center mb-6">
          পেমেন্ট যাচাই হওয়ার পর আপনার অনুদান নিশ্চিত করা হবে।
        </p>

        {loading && <p className="text-center text-ink-400 text-sm">লোড হচ্ছে...</p>}
        {error && <p className="text-center text-red-600 text-sm">{error}</p>}

        {donation && (
          <div className="border border-ink-100 rounded-lg divide-y divide-ink-100 text-sm">
            <Row label="দাতার নাম" value={donation.name} />
            <Row label="পরিমাণ" value={`৳${Number(donation.amount).toLocaleString('bn-BD')}`} />
            <Row label="Payment Method" value={donation.paymentMethod} />
            <Row label="Transaction ID" value={donation.transactionId} />
            <Row
              label="জমাদানের সময়"
              value={new Date(donation.createdAt).toLocaleString('bn-BD')}
            />
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-ink-500">Verification Status</span>
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full border ${STATUS_STYLE[donation.status]}`}
              >
                {STATUS_LABEL[donation.status]}
              </span>
            </div>
          </div>
        )}

        <Link
          to="/"
          className="block text-center mt-8 text-sm text-ink-600 underline hover:text-ink-800"
        >
          হোমপেজে ফিরে যান
        </Link>
      </div>
    </section>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between px-4 py-3">
      <span className="text-ink-500">{label}</span>
      <span className="text-ink-800 font-medium">{value}</span>
    </div>
  )
}
