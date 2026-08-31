export default function Contact() {
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-2xl sm:text-3xl text-ink-800 mb-6 text-center">যোগাযোগ</h1>
      <div className="bg-white rounded-card shadow-soft p-6 text-ink-700 leading-relaxed space-y-3">
        <p>যেকোনো প্রশ্ন বা মতামতের জন্য যোগাযোগ করুন:</p>
        <p>
          <span className="font-medium">ইমেইল:</span>{' '}
          <a href="mailto:contact@example.com" className="text-ink-600 underline">
            contact@example.com
          </a>
        </p>
        <p>
          <span className="font-medium">মোবাইল:</span> 01970826792
        </p>
        <p className="text-xs text-ink-400 pt-2">
          অনুগ্রহ করে মনে রাখবেন, এটি একটি ব্যক্তিগত উদ্যোগ। কোনো অফিসিয়াল কার্যালয় বা প্রতিষ্ঠান নেই।
        </p>
      </div>
    </section>
  )
}
