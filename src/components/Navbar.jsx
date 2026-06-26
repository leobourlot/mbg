import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'El Equipo', href: '#equipo' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-dark/95 backdrop-blur-md border-b border-gold/15 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 shrink-0">
            <img
              src="/logo-light.png"
              alt="MBG & Asociados"
              className="h-9 md:h-12 w-auto object-contain rounded-md"
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/70 hover:text-gold transition-colors duration-250 text-xs font-semibold tracking-widest uppercase"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA phone */}
          <a
            href={`tel:+${import.meta.env.VITE_PHONE}`}
            className="hidden md:flex items-center gap-2 bg-gold hover:bg-gold-light text-dark text-xs font-bold tracking-wider uppercase px-5 py-3 rounded transition-all duration-250 hover:-translate-y-px hover:shadow-lg hover:shadow-gold/30"
          >
            <Phone size={13} />
            345 439-0040 · 24Hs
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-1"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-dark flex flex-col items-center justify-center gap-8"
          >
            <button onClick={() => setOpen(false)} className="absolute top-6 right-6 text-white">
              <X size={30} />
            </button>
            <img src="/logo-light.png" alt="MBG" className="h-16 mb-4" />
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-serif text-3xl text-white hover:text-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+5493454390040"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center gap-2 bg-gold text-dark font-bold px-8 py-4 rounded text-sm tracking-wider"
            >
              <Phone size={16} /> 345 439-0040 · 24Hs
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
