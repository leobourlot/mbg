import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonios = [
  {
    estrellas: 5,
    texto: 'Excelente atención, y muy profesionales, siempre muy atentos a lo que uno necesita, están al detalle. Gracias.',
    autor: 'Damian A.',
    ciudad: 'Concordia',
  },
  {
    estrellas: 5,
    texto: 'Excelente profesional. Me escuchó y acompañó antes, durante y después del proceso. Super atenta y con perspectiva de género. Muy buena atención en el estudio. Resolvió mi caso con rapidez y estuvo disponible para resolver mis inquietudes 24/7. Recomiendo.',
    autor: 'P.R.',
    ciudad: 'Concordia',
  },
  {
    estrellas: 5,
    texto: 'Gracias por su servicio, dedicación, hicieron un trabajo sobresaliente en todo sentido, siempre vamos a estar muy agradecido por su exelente trabajo, desde ya muchas gracias!!',
    autor: 'Sergio T.',
    ciudad: 'Concordia',
  },
]

const medios = [
  {
    cita: '"La abogada que defiende a su gente las 24 horas. Fundadora de MBG & Asociados, construyó desde cero un estudio jurídico que hoy es referencia en la región."',
    fuente: 'Revista Noticias · Grupo Perfil · Abril 2026',
  },
]

export default function Testimonios() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="testimonios" ref={ref}>
      {/* Testimonios */}
      <div className="py-24 px-6" style={{ background: 'linear-gradient(180deg, #1a1208 0%, #1D1D1B 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-4"
          >
            <h2 className="font-serif text-white text-4xl md:text-5xl font-bold mb-3">
              Lo que dicen nuestros clientes
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-4" />
            <p className="text-white/40 text-xs tracking-wider">
              +271 reseñas reales y verificadas en Google · Promedio 4.9 estrellas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {testimonios.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
                className="bg-white/5 border border-white/8 rounded-xl p-7"
              >
                <div className="flex gap-0.5 text-gold text-lg mb-4">
                  {'★'.repeat(t.estrellas)}
                </div>
                <p className="text-white/75 text-sm italic leading-relaxed mb-5">
                  "{t.texto}"
                </p>
                <p className="text-gold text-xs font-semibold">- {t.autor} - {t.ciudad}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex justify-center mt-10"
          >
            <a
              href="https://www.google.com/search?sca_esv=d1946b299fc53e00&sxsrf=ANbL-n698w7x32rVKKXpOSWscXR-v-mJWg:1781705973199&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOfGUNmQ0gcnb4J9HOnKsVBE7-QRQehrqoheWst15KRbKQbW9MJpEcgyAB_kN3AjIfS5-vIGLTSZB-U1cWv2V2bbe_0DhYnWRYpm6DnKmUR3GRYJos4_xO9h-bfoAZS62R1nBUJ6V5_1BUuXdSSD53ha8Zs1L&q=MBG+%26+ASOCIADOS+%7C+ABOGADOS+PENALISTAS+24HS+EN+CONCORDIA+Opiniones&sa=X&ved=2ahUKEwiMq4H9u46VAxWqqZUCHVLOF4wQ0bkNegQIOxAH&biw=1920&bih=919&dpr=1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-gold/40 text-gold text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full hover:bg-gold/10 transition-colors"
            >
              ★ Ver las +271 reseñas completas en Google
            </a>
          </motion.div>
        </div>
      </div>

      {/* En los medios */}
      <div className="bg-cream-dark py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-dark text-3xl font-bold mb-4">MBG en los medios</h2>
            <div className="w-10 h-0.5 bg-gold mx-auto mb-10" />
            {medios.map((m, i) => (
              <div key={i} className="border-l-4 border-gold pl-6 text-left bg-white rounded-r-xl py-6 pr-6 shadow-sm">
                <p className="font-serif text-dark/75 text-lg italic leading-relaxed mb-3">{m.cita}</p>
                <p className="text-dark/40 text-xs font-semibold tracking-widest uppercase">— {m.fuente}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
