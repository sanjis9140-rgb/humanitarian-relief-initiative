import { Link } from 'react-router-dom'
import Disclosure from '../components/Disclosure'
import DonationForm from '../components/DonationForm'

const helpCards = [
  {
    emoji: '🍚',
    title: 'খাদ্য সহায়তা',
    body: 'প্রয়োজনীয় খাদ্য সহায়তার জন্য সহযোগিতা।'
  },
  {
    emoji: '💧',
    title: 'পানি',
    body: 'বিশুদ্ধ পানি ও প্রয়োজনীয় পানীয় সহায়তা।'
  },
  {
    emoji: '🏥',
    title: 'চিকিৎসা সহায়তা',
    body: 'জরুরি চিকিৎসা ও স্বাস্থ্যসেবায় সহযোগিতা।'
  }
]

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        {/* One quiet decorative accent behind the hero only - not repeated elsewhere on the page. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-ink-100/70 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto sm:px-6 pt-8 sm:pt-16 pb-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center">
            {/* Full-bleed on mobile for a more considered, native feel; boxed card from sm up. */}
            <div className="order-first md:order-last aspect-[16/10] sm:aspect-[4/3] sm:rounded-card overflow-hidden shadow-soft bg-ink-100">
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop"
                alt="ত্রাণ সহায়তা বিতরণের প্রতীকী ছবি"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>

            <div className="px-4 sm:px-0 pt-6 md:pt-0">
              <h1 className="font-display text-[1.75rem] leading-[1.25] sm:text-4xl md:text-5xl sm:leading-tight text-ink-800 mb-4 sm:mb-5">
                মানবিক সহায়তার জন্য পাশে দাঁড়ান
              </h1>
              <p className="text-ink-600 text-base sm:text-lg leading-relaxed mb-7 sm:mb-8">
                আপনার সামান্য সহযোগিতাও সংকটে থাকা মানুষের জন্য খাবার, পানি ও প্রয়োজনীয়
                সহায়তা পৌঁছে দিতে সাহায্য করতে পারে।
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-7">
                <Link
                  to="/donate"
                  className="text-center rounded-full bg-ember-600 hover:bg-ember-700 text-white font-medium px-7 py-3.5 sm:py-3 shadow-soft transition-colors"
                >
                  দান করুন
                </Link>
                <Link
                  to="/about"
                  className="text-center rounded-full border border-ink-300 text-ink-700 hover:border-ink-500 font-medium px-7 py-3.5 sm:py-3 transition-colors"
                >
                  আমাদের উদ্যোগ সম্পর্কে জানুন
                </Link>
              </div>
              <Disclosure compact />
            </div>
          </div>
        </div>
      </section>

      <section id="donate" className="bg-ink-50/60 border-y border-ink-100 mt-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="font-display text-2xl sm:text-3xl text-ink-800 mb-6 text-center">
            আপনার অনুদান দিন
          </h2>
          <DonationForm />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-2xl sm:text-3xl text-ink-800 mb-8 text-center">
          আপনার সহায়তা যেভাবে কাজে লাগে
        </h2>
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
          {helpCards.map((c) => (
            <div key={c.title} className="bg-white rounded-card shadow-soft p-6 text-center">
              <div
                className="w-12 h-12 mx-auto mb-3 rounded-full bg-ink-50 flex items-center justify-center text-2xl"
                aria-hidden="true"
              >
                {c.emoji}
              </div>
              <h3 className="font-display text-lg text-ink-800 mb-2">{c.title}</h3>
              <p className="text-sm text-ink-600 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-ink-400 text-center mt-6 max-w-xl mx-auto leading-relaxed">
          বাস্তব যাচাইকৃত তথ্য না থাকলে আমরা দাবি করি না যে এই সহায়তা ইতিমধ্যে বিতরণ করা হয়েছে।
        </p>
      </section>
    </>
  )
}
