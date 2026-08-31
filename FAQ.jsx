import { useState } from 'react'

const faqs = [
  {
    q: 'এই উদ্যোগটি কি কোনো নিবন্ধিত এনজিও?',
    a: 'না। এটি একটি ব্যক্তিগত/অনানুষ্ঠানিক মানবিক সহায়তা উদ্যোগ, কোনো নিবন্ধিত সংস্থা নয়।'
  },
  {
    q: 'আমার অনুদান কি সাথে সাথে নিশ্চিত হয়?',
    a: 'না। পেমেন্ট জমা দেওয়ার পর তা "Pending Verification" অবস্থায় থাকে এবং ম্যানুয়ালি যাচাই করার পরই নিশ্চিত করা হয়।'
  },
  {
    q: 'আমাকে কি PIN বা OTP দিতে হবে?',
    a: 'না, কখনোই না। আমরা কখনো PIN, OTP বা পাসওয়ার্ড জিজ্ঞাসা করি না। কেউ চাইলে তা প্রতারণা।'
  },
  {
    q: 'আমার Transaction ID কোথায় পাব?',
    a: 'পেমেন্ট সম্পন্ন হওয়ার পর আপনার bKash বা Nagad অ্যাপে/মেসেজে প্রদর্শিত নিশ্চিতকরণ নম্বরটিই Transaction ID।'
  }
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-2xl sm:text-3xl text-ink-800 mb-8 text-center">জিজ্ঞাসা</h1>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="bg-white rounded-card shadow-soft overflow-hidden">
            <button
              className="w-full text-right px-5 py-4 flex justify-between items-center gap-4"
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              aria-expanded={openIdx === i}
            >
              <span className="text-ink-800 font-medium text-right flex-1">{f.q}</span>
              <span className="text-ink-400 shrink-0">{openIdx === i ? '−' : '+'}</span>
            </button>
            {openIdx === i && (
              <p className="px-5 pb-4 text-sm text-ink-600 leading-relaxed">{f.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
