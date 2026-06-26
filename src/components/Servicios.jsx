import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HeartHandshake, BriefcaseBusiness, ScrollText, TrafficCone, Scale } from 'lucide-react'
import { CarIcon, GavelIcon } from "@phosphor-icons/react";

const servicios = [
  {
    Icon: GavelIcon,
    title: 'Derecho Penal',
    desc: 'Defensa penal inmediata las 24hs. Excarcelaciones, imputados, defensas en flagrancia y procesos penales complejos.',
  },
  {
    Icon: HeartHandshake,
    title: 'Derecho de Familia',
    desc: 'Divorcios, cuota alimentaria, tenencia y régimen de visitas, violencia de género, medidas de protección.',
  },
  {
    Icon: BriefcaseBusiness,
    title: 'Derecho Laboral',
    desc: 'Despidos injustificados, indemnizaciones, accidentes de trabajo, liquidaciones y reclamos laborales.',
  },
  {
    Icon: ScrollText,
    title: 'Sucesiones y Herencias',
    desc: 'Declaratoria de herederos, partición de bienes, sucesiones testamentarias e intestadas en Entre Ríos.',
  },
  {
    Icon: CarIcon,
    title: 'Accidentes de Tránsito',
    desc: 'Reclamación de daños y perjuicios, gestión con compañías de seguros, lesiones y siniestros viales.',
  },
  {
    Icon: Scale,
    title: 'Civil y Comercial',
    desc: 'Contratos, deudas, desalojos, cobros ejecutivos y todo tipo de conflictos civiles y comerciales.',
  },
]

export default function Servicios() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="servicios" className="bg-cream-dark border-gold/20 py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-dark text-4xl md:text-5xl font-bold mb-4">
            ¿En qué podemos ayudarte?
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-dark/50 text-sm max-w-xl mx-auto leading-relaxed">
            Cubrimos todas las áreas del derecho que afectan a las familias y trabajadores de la región
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {servicios.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 + i * 0.08 }}
              className="group bg-gold-light border border-dark/8 rounded-lg p-8 flex flex-col items-center text-center hover:-translate-y-1 hover:shadow-xl hover:shadow-dark/8 transition-all duration-300 cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-dark flex items-center justify-center mb-5 group-hover:bg-dark-mid transition-colors">
                <s.Icon size={26} className="text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-dark text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-dark/55 text-sm leading-relaxed mb-5">{s.desc}</p>
              <a
                href="#contacto"
                className="text-gold text-xs font-bold tracking-widest uppercase hover:text-dark transition-colors"
              >
                Consultá ahora →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
