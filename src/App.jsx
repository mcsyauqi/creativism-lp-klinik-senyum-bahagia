import Header from './components/Header'
import Hero from './components/Hero'
import Empathy from './components/Empathy'
import Services from './components/Services'
import Technology from './components/Technology'
import Doctors from './components/Doctors'
import BeforeAfter from './components/BeforeAfter'
import PatientJourney from './components/PatientJourney'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import Payment from './components/Payment'
import VirtualTour from './components/VirtualTour'
import Promo from './components/Promo'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Empathy />
        <Services />
        <Technology />
        <Doctors />
        <BeforeAfter />
        <PatientJourney />
        <Stats />
        <Testimonials />
        <Payment />
        <VirtualTour />
        <Promo />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
