import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

const PRESET_AMOUNTS = [500, 1000, 5000, 10000]
const PAYMENT_NUMBER = '01970826792'

export default function DonationForm() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [amount, setAmount] = useState(1000)
  const [customAmount, setCustomAmount] = useState('')
  const [method, setMethod] = useState('bKash')
  const [transactionId, setTransactionId] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const effectiveAmount = customAmount ? Number(customAmount) : amount

  function validate() {
    const e = {}
    if (!name.trim() || name.trim().length < 2) e.name = 'সঠিক নাম লিখুন।'
    if (!/^01[3-9]\d{8}$/.test(mobile.trim())) e.mobile = 'সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন।'
    if (!effectiveAmount || effectiveAmount < 10) e.amount = 'সঠিক পরিমাণ লিখুন (নূন্যতম ৳১০)।'
    if (!transactionId.trim() || transactionId.trim().length < 4)
      e.transactionId = 'Transaction ID লিখুন (পেমেন্ট অ্যাপ থেকে পাওয়া)।'
    return e
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    setServerError('')
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return

    setSubmitting(true)
    try {
      const res = await api.post('/donations', {
        name: name.trim(),
        mobile: mobile.trim(),
        amount: effectiveAmount,
        paymentMethod: method,
        transactionId: transactionId.trim()
      })
      navigate(`/donation-confirmation/${res.data.id}`)
    } catch (err) {
      setServerError(
        err?.response?.data?.message ||
          'দুঃখিত, কিছু একটা সমস্যা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white rounded-card shadow-soft p-5 sm:p-8 space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink-700 mb-1.5">
          আপনার নাম লিখুন
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-ink-200 px-4 py-3 text-ink-800 focus:border-ink-500"
          placeholder="যেমন: রাহিম উদ্দিন"
        />
        {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="mobile" className="block text-sm font-medium text-ink-700 mb-1.5">
          মোবাইল নম্বর লিখুন
        </label>
        <input
          id="mobile"
          type="tel"
          inputMode="numeric"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full rounded-lg border border-ink-200 px-4 py-3 text-ink-800 focus:border-ink-500"
          placeholder="01XXXXXXXXX"
        />
        {errors.mobile && <p className="text-sm text-red-600 mt-1">{errors.mobile}</p>}
      </div>

      <div>
        <span className="block text-sm font-medium text-ink-700 mb-1.5">অনুদানের পরিমাণ</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESET_AMOUNTS.map((amt) => (
            <button
              type="button"
              key={amt}
              onClick={() => {
                setAmount(amt)
                setCustomAmount('')
              }}
              className={`rounded-lg py-3 text-sm font-medium border transition-colors ${
                !customAmount && amount === amt
                  ? 'bg-ink-600 text-white border-ink-600'
                  : 'border-ink-200 text-ink-700 hover:border-ink-400'
              }`}
            >
              ৳{amt.toLocaleString('bn-BD')}
            </button>
          ))}
        </div>
        <input
          type="number"
          min="10"
          value={customAmount}
          onChange={(e) => setCustomAmount(e.target.value)}
          placeholder="নিজের পরিমাণ লিখুন"
          className="mt-3 w-full rounded-lg border border-ink-200 px-4 py-3 text-ink-800 focus:border-ink-500"
        />
        {errors.amount && <p className="text-sm text-red-600 mt-1">{errors.amount}</p>}
      </div>

      <div>
        <span className="block text-sm font-medium text-ink-700 mb-1.5">Payment Method</span>
        <div className="grid grid-cols-2 gap-3">
          {['bKash', 'Nagad'].map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => setMethod(m)}
              className={`rounded-lg py-3 text-sm font-medium border transition-colors ${
                method === m ? 'bg-ink-600 text-white border-ink-600' : 'border-ink-200 text-ink-700'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-ink-50 rounded-lg p-4 space-y-2">
        <p className="text-sm font-medium text-ink-700">ব্যক্তিগত উদ্যোগের পেমেন্ট নম্বর</p>
        <p className="text-lg font-semibold text-ink-800 tracking-wide">
          বিকাশ / নগদ: {PAYMENT_NUMBER}
        </p>
        <p className="text-xs text-ink-500">
          এই নম্বরটি কোনো নিবন্ধিত প্রতিষ্ঠানের অফিসিয়াল অ্যাকাউন্ট নয়, ব্যক্তিগত উদ্যোগে পরিচালিত।
        </p>
      </div>

      <div className="bg-white border border-ink-100 rounded-lg p-4">
        <p className="text-sm font-medium text-ink-700 mb-2">পেমেন্ট নির্দেশনা</p>
        <ol className="list-decimal list-inside text-sm text-ink-600 space-y-1.5 leading-relaxed">
          <li>আপনার পছন্দের bKash অথবা Nagad অ্যাপ খুলুন।</li>
          <li>উপরে প্রদর্শিত নম্বরে নির্ধারিত পরিমাণ টাকা পাঠান।</li>
          <li>Transaction ID সংরক্ষণ করুন।</li>
          <li>নিচের ঘরে Transaction ID জমা দিন।</li>
          <li>যাচাই না হওয়া পর্যন্ত আপনার donation status "Pending Verification" থাকবে।</li>
        </ol>
      </div>

      <div>
        <label htmlFor="txn" className="block text-sm font-medium text-ink-700 mb-1.5">
          Transaction ID লিখুন
        </label>
        <input
          id="txn"
          type="text"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          className="w-full rounded-lg border border-ink-200 px-4 py-3 text-ink-800 focus:border-ink-500"
          placeholder="যেমন: 8N7A6X5B4C"
        />
        {errors.transactionId && <p className="text-sm text-red-600 mt-1">{errors.transactionId}</p>}
        <p className="text-xs text-ink-400 mt-2">
          আমরা কখনোই আপনার PIN, OTP বা পাসওয়ার্ড জিজ্ঞাসা করি না। এই ধরনের কোনো তথ্য এখানে দেবেন না।
        </p>
      </div>

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-ember-600 hover:bg-ember-700 disabled:opacity-60 text-white font-medium py-3.5 shadow-soft transition-colors"
      >
        {submitting ? 'জমা হচ্ছে...' : 'অনুদান জমা দিন'}
      </button>
    </form>
  )
}
