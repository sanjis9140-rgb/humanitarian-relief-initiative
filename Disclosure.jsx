export default function Disclosure({ compact = false }) {
  return (
    <div
      role="note"
      className={`bg-ink-50 border border-ink-200 rounded-card text-ink-700 ${
        compact ? 'text-xs px-4 py-3' : 'text-sm px-5 py-4'
      } leading-relaxed`}
    >
      <span className="font-medium">গুরুত্বপূর্ণ তথ্য:</span> Humanitarian Relief
      Initiative একটি ব্যক্তিগত/অনানুষ্ঠানিক মানবিক সহায়তা উদ্যোগ। এটি কোনো নিবন্ধিত
      NGO, ফাউন্ডেশন বা সরকারি প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইট নয়। অনুদান দেওয়ার আগে
      প্রদত্ত তথ্য যাচাই করুন।
    </div>
  )
}
