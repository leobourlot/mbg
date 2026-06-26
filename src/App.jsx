import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PorQueElegirnos from './components/PorQueElegirnos'
import Servicios from './components/Servicios'
import Equipo from './components/Equipo'
import Testimonios from './components/Testimonios'
import FAQ from './components/FAQ'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PorQueElegirnos />
        <Servicios />
        {/* <Equipo /> */}
        <Testimonios />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
