import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, Landmark, Tv, Users, MapPin } from 'lucide-react'
import { StarIcon } from "@phosphor-icons/react";

const stats = [
  { num: '+271', label: 'Reseñas Google' },
  { num: '4.9', label: 'Calificación promedio' },
  { num: '24hs', label: 'Disponibilidad' },
  { num: '+3', label: 'Años de trayectoria' },
]

const razones = [
  { Icon: Clock,    title: 'Atención 24 Horas',         desc: 'Los problemas legales no esperan. Estamos disponibles para vos todos los días, a cualquier hora.' },
  { Icon: Landmark, title: 'Frente a Tribunales',        desc: 'Nuestra oficina está en Mitre 132, a pasos de los Tribunales de Concordia.' },
  { Icon: StarIcon,     title: '+271 Clientes Satisfechos',  desc: 'El estudio con más reseñas y mejor calificación en Google de toda Concordia.' },
  { Icon: Tv,       title: 'Reconocidos en Medios',      desc: 'Nuestro trabajo fue destacado por Revista Noticias del Grupo Perfil a nivel nacional.' },
  { Icon: Users,    title: 'Equipo Multidisciplinario',  desc: 'Somos un equipo de profesionales especializados en distintas ramas del derecho.' },
  { Icon: MapPin,   title: 'Toda la Región',             desc: 'Concordia, Federación, Chajarí, Colón, La Paz y toda la zona norte de Entre Ríos.' },
]

export default function PorQueElegirnos() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <>
      {/* Stats bar */}
      <div className="bg-cream-dark border-y border-gold/20">
        <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="font-serif text-4xl font-light text-dark mb-1">{s.num}</div>
              <div className="text-xs font-semibold tracking-widest uppercase text-dark/45">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Por qué elegirnos */}
      <section
        ref={ref}
        className="py-24 px-6"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, #3d2a10 0%, #2a1a08 40%, #1D1D1B 80%)',
        }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-white text-4xl md:text-5xl font-bold mb-4">
              ¿Por qué elegir MBG & Asociados?
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-4" />
            <p className="text-white/50 text-sm max-w-xl mx-auto leading-relaxed">
              Construimos este estudio con una convicción: cada persona merece una defensa legal de calidad
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {razones.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.09 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center mb-4 bg-gold/5">
                  <r.Icon size={26} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-gold text-xl font-semibold mb-2">{r.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
