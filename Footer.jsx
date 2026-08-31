import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink-700 text-ink-100 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-3">
        <div>
          <h3 className="font-display text-white text-lg mb-3">মানবিক সহায়তা উদ্যোগ</h3>
          <p className="text-sm text-ink-200 leading-relaxed">
            Humanitarian Relief Initiative একটি ব্যক্তিগত/অনানুষ্ঠানিক মানবিক সহায়তা উদ্যোগ।
            এটি কোনো নিবন্ধিত NGO, ফাউন্ডেশন বা সরকারি প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইট নয়।
          </p>
        </div>

        <div>
          <h4 className="text-white text-sm font-medium mb-3">পাতাসমূহ</h4>
          <ul className="space-y-2 text-sm text-ink-200">
            <li><Link to="/about" className="hover:text-white">উদ্যোগ সম্পর্কে</Link></li>
            <li><Link to="/transparency" className="hover:text-white">স্বচ্ছতা ও জবাবদিহিতা</Link></li>
            <li><Link to="/faq" className="hover:text-white">জিজ্ঞাসা</Link></li>
            <li><Link to="/contact" className="hover:text-white">যোগাযোগ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-medium mb-3">প্রশাসনিক</h4>
          <ul className="space-y-2 text-sm text-ink-200">
            <li><Link to="/admin/login" className="hover:text-white">Admin Login</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-600 py-5 text-center text-xs text-ink-300 px-4">
        © {new Date().getFullYear()} মানবিক সহায়তা উদ্যোগ — একটি ব্যক্তিগত উদ্যোগ। সর্বস্বত্ব সংরক্ষিত নয়; স্বচ্ছতার সাথে পরিচালিত।
      </div>
    </footer>
  )
}
