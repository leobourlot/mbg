import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: '¿Cómo se calcula la cuota alimentaria en Argentina?',
    a: 'La cuota alimentaria se fija teniendo en cuenta los ingresos del alimentante, las necesidades del menor (salud, educación, vestimenta, recreación) y el nivel de vida familiar. En general se estima entre el 20% y el 33% del ingreso del progenitor no conviviente, aunque puede variar según cada caso. Lo ideal es consultar con un abogado para evaluar la situación particular.',
  },
  {
    q: '¿Qué hago si me detienen o me llaman como imputado?',
    a: 'Lo primero es no declarar sin asistencia de un abogado defensor. Tenés derecho a guardar silencio y a ser asistido por un letrado de tu elección antes de cualquier acto procesal. Contactanos de inmediato: atendemos las 24 horas para casos de detención o citación como imputado.',
  },
  {
    q: '¿Cuánto tarda una sucesión en Entre Ríos?',
    a: 'El tiempo varía según la complejidad del acervo hereditario y si hay o no conflicto entre herederos. Un proceso sin conflictos puede resolverse en 6 a 12 meses. Si hay bienes inmuebles, deudas o herederos en desacuerdo, puede extenderse. Es importante iniciar el trámite cuanto antes para evitar complicaciones.',
  },
  {
    q: 'Me despidieron, ¿qué me corresponde?',
    a: 'Si fuiste despedido sin causa justificada, tenés derecho a indemnización por antigüedad, preaviso, integración del mes de despido y vacaciones proporcionales, entre otros conceptos. El cálculo depende de tu antigüedad, remuneración y tipo de contrato. Consultanos para revisar si el monto ofrecido es correcto o si corresponde reclamar más.',
  },
  {
    q: '¿Atienden en Federación, Chajarí y otras ciudades?',
    a: 'Sí. Si bien nuestra oficina principal está en Mitre 132, Concordia —frente a los Tribunales—, brindamos asesoramiento y representación en toda la zona norte de Entre Ríos, incluyendo Federación, Chajarí, Colón, La Paz y localidades cercanas.',
  },
]

function Item({ faq, i }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: i * 0.07 }}
      className="border-b border-dark/10 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="text-dark text-sm font-semibold group-hover:text-gold transition-colors">
          {faq.q}
        </span>
        <span className="shrink-0 text-gold">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            {/* <p className="text-dark/55 text-sm leading-relaxed pb-5">{faq.a}</p> */}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-cream py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-dark text-4xl md:text-5xl font-bold mb-3">
            Preguntas frecuentes
          </h2>
          <div className="w-10 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-dark/45 text-sm">
            Las consultas más comunes que nos hacen en Concordia y la región
          </p>
        </div>
        <div>
          {faqs.map((faq, i) => <Item key={i} faq={faq} i={i} />)}
        </div>
      </div>
    </section>
  )
}
