import Disclosure from '../components/Disclosure'
import DonationForm from '../components/DonationForm'

export default function Donate() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-2xl sm:text-3xl text-ink-800 mb-4 text-center">
        আপনার অনুদান দিন
      </h1>
      <div className="mb-6">
        <Disclosure />
      </div>
      <DonationForm />
    </section>
  )
}
