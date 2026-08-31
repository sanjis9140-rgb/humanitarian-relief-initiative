const cards = [
  { emoji: '🍚', title: 'খাদ্য সহায়তা', body: 'প্রয়োজনীয় খাদ্য সহায়তার জন্য সহযোগিতা।' },
  { emoji: '💧', title: 'পানি', body: 'বিশুদ্ধ পানি ও প্রয়োজনীয় পানীয় সহায়তা।' },
  { emoji: '🏥', title: 'চিকিৎসা সহায়তা', body: 'জরুরি চিকিৎসা ও স্বাস্থ্যসেবায় সহযোগিতা।' }
]

export default function HowItHelps() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-2xl sm:text-3xl text-ink-800 mb-8 text-center">
        সহায়তা যেভাবে কাজে লাগে
      </h1>
      <div className="grid sm:grid-cols-3 gap-5 mb-8">
        {cards.map((c) => (
          <div key={c.title} className="bg-white rounded-card shadow-soft p-6 text-center">
            <div className="text-3xl mb-3" aria-hidden="true">{c.emoji}</div>
            <h2 className="font-display text-lg text-ink-800 mb-2">{c.title}</h2>
            <p className="text-sm text-ink-600 leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-ink-500 text-center leading-relaxed max-w-2xl mx-auto">
        বাস্তব ও যাচাইকৃত তথ্য না থাকলে আমরা দাবি করি না যে এই সহায়তা ইতিমধ্যে কারও কাছে
        বিতরণ করা হয়েছে। যাচাইকৃত ব্যয়ের প্রমাণ পাওয়া গেলে তা স্বচ্ছতা পাতায় প্রকাশ করা হবে।
      </p>
    </section>
  )
}
