import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PayPage from './pages/PayPage'
import PosPage from './pages/PosPage'

const PAYMENTS_ENABLED = false

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Paused: card payments move to Optimo's Charge links. Flip PAYMENTS_ENABLED to bring these back. */}
        {PAYMENTS_ENABLED && <Route path="/pay" element={<PayPage />} />}
        {PAYMENTS_ENABLED && <Route path="/pos" element={<PosPage />} />}
        {/* Redirect any stray or legacy paths back to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
