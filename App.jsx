import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Donate from './pages/Donate'
import About from './pages/About'
import HowItHelps from './pages/HowItHelps'
import Transparency from './pages/Transparency'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import DonationConfirmation from './pages/DonationConfirmation'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-helps" element={<HowItHelps />} />
          <Route path="/transparency" element={<Transparency />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donation-confirmation/:id" element={<DonationConfirmation />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
