import Disclosure from '../components/Disclosure'

export default function About() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="font-display text-2xl sm:text-3xl text-ink-800">উদ্যোগ সম্পর্কে</h1>
      <Disclosure />
      <div className="prose-none text-ink-700 leading-relaxed space-y-4">
        <p>
          Humanitarian Relief Initiative (মানবিক সহায়তা উদ্যোগ) একজন ব্যক্তির উদ্যোগে
          পরিচালিত একটি অনানুষ্ঠানিক মানবিক সহায়তা কার্যক্রম। এর লক্ষ্য হলো সংকটে থাকা
          মানুষের জন্য খাদ্য, পানি ও চিকিৎসা সহায়তা সংগ্রহে সহযোগিতা করা।
        </p>
        <p>
          এটি কোনো নিবন্ধিত এনজিও, ফাউন্ডেশন বা সরকারি প্রতিষ্ঠান নয়। কোনো সরকারি
          অনুমোদন, দাতব্য সংস্থার সনদ, বা অন্য কোনো প্রতিষ্ঠানের সাথে অফিসিয়াল
          সম্পর্কের দাবি এই উদ্যোগ করে না।
        </p>
        <p>
          আমরা বিশ্বাস করি স্বচ্ছতা সবচেয়ে গুরুত্বপূর্ণ। তাই প্রতিটি অনুদান manually
          যাচাই করা হয়, এবং যাচাই না হওয়া পর্যন্ত তা "Pending Verification" হিসেবে
          চিহ্নিত থাকে। অনুদান দেওয়ার আগে অনুগ্রহ করে নিজে থেকেও যাচাই করে নিন।
        </p>
      </div>
    </section>
  )
}
