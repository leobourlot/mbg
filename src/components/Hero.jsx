import { motion } from 'framer-motion'
import { MapPin, ChevronDown } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.4, 0, 0.2, 1] },
})

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 55% 45%, #3d2a10 0%, #2a1a08 20%, #1D1D1B 50%, #111110 100%)',
      }}
    >
      {/* Subtle grain overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Decorative radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(203,167,115,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pb-8 md:pt-24 md:pb-0">
        {/* Location badge */}
        <motion.div {...fadeUp(0.2)} className="flex justify-center mb-8">
          <span className="flex items-center gap-2 border border-gold/40 text-gold/90 text-xs font-semibold tracking-widest uppercase px-5 py-2 rounded-full">
            <MapPin size={12} />
            Frente a Tribunales · Mitre Nº 132, Concordia
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          {...fadeUp(0.35)}
          className="font-serif text-white leading-tight mb-6"
          style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)', fontWeight: 700 }}
        >
          Abogados en Concordia{' '}
          <span style={{ color: '#CBA773' }}>que defienden tu caso</span>{' '}
          las 24 horas
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fadeUp(0.5)}
          className="text-white/55 text-sm tracking-widest mb-6"
        >
          Derecho Penal · Familia · Laboral · Sucesiones · Accidentes
        </motion.p>

        {/* Stars */}
        <motion.div {...fadeUp(0.6)} className="flex flex-col items-center gap-1 mb-10">
          <div className="flex gap-1 text-gold text-xl">★★★★★</div>
          <p className="text-white/40 text-xs tracking-wider">
            +271 reseñas verificadas en Google · Promedio 4.9 / 5
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div {...fadeUp(0.7)} className="flex flex-wrap gap-4 justify-center">
          <a
            href={`https://wa.me/${import.meta.env.VITE_PHONE}?text=Hola%2C%20quiero%20hacer%20una%20consulta%20legal.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gold hover:bg-gold-light text-dark font-bold text-sm tracking-wider uppercase px-8 py-4 rounded transition-all duration-250 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/30"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Consultá por WhatsApp
          </a>
          <a
            href={`tel:+${import.meta.env.VITE_PHONE}`}
            className="flex items-center gap-2 border border-white/25 hover:border-gold text-white hover:text-gold font-semibold text-sm tracking-wider uppercase px-8 py-4 rounded transition-all duration-250 hover:-translate-y-0.5"
          >
            📞 Llamar ahora
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/25"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  )
}
