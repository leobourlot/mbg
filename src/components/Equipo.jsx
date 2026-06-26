import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const equipo = [
  {
    nombre: 'Dra. María Belén Gómez',
    cargo: 'Socia Fundadora',
    especialidad: 'Derecho Civil - Familia',
    bio: 'Fundadora de MBG & Asociados. Abogada reconocida en medios nacionales por su compromiso con la defensa legal accesible para todos. Atención 24 horas.',
    iniciales: 'MBG',
    foto: '/fotos/foto1.jpg',
    linkedin: '#',
  },
  {
    nombre: 'Dr. Pablo Palacio',
    cargo: 'Socio',
    especialidad: 'Derecho Penal',
    bio: 'Especializado en derecho civil y comercial. Amplia experiencia en contratos, sucesiones y conflictos patrimoniales en Entre Ríos.',
    iniciales: 'PP',
    foto: '/fotos/foto2.jpg',
    linkedin: '#',
  },
  {
    nombre: 'Dr. Martín Lombardo',
    cargo: 'Socio',
    especialidad: 'Derecho Penal',
    bio: 'Especialista en derecho laboral y accidentes de tránsito. Representación de trabajadores y víctimas en toda la región norte de Entre Ríos.',
    iniciales: 'ML',
    foto: '/fotos/foto3.jpg',
    linkedin: '#',
  },
  {
    nombre: '',
    cargo: 'Abogado',
    especialidad: 'Derecho de Familia · Sucesiones',
    bio: 'Dedicado al derecho de familia y sucesiones. Acompaña a las familias en procesos de divorcio, herencias y cuestiones alimentarias.',
    iniciales: 'IR',
    foto: '/fotos/foto4.jpg',
    linkedin: '#',
  },
  {
    nombre: '',
    cargo: 'Abogada',
    especialidad: 'Derecho Penal · Violencia de Género',
    bio: 'Especializada en causas penales y violencia de género. Defensa y asistencia a víctimas con enfoque humano y compromiso social.',
    iniciales: 'CM',
    foto: '/fotos/foto5.jpg',
    linkedin: '#',
  },
  {
    nombre: '',
    cargo: 'Abogado',
    especialidad: 'Civil · Contratos',
    bio: 'Dedicado al asesoramiento en derecho civil y contratos. Gestión de conflictos comerciales y cobranzas ejecutivas en Concordia y la región.',
    iniciales: 'TA',
    foto: '/fotos/foto6.jpg',
    linkedin: '#',
  },
]

function Avatar({ foto, iniciales }) {
  const [err, setErr] = useState(false)
  const show = foto && !err

  return (
    <div className="w-28 h-28 rounded-full border-2 border-gold/50 overflow-hidden flex items-center justify-center mb-5 shrink-0 shadow-lg"
      style={{ background: show ? 'transparent' : 'rgba(203,167,115,0.1)' }}
    >
      {show ? (
        <img
          src={foto}
          alt={iniciales}
          onError={() => setErr(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <span className="font-serif text-3xl text-gold font-medium">{iniciales}</span>
      )}
    </div>
  )
}

export default function Equipo() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="equipo"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #f8f4ee 0%, #ede7da 100%)' }}
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 text-gold text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-gold" />
            El Equipo
            <span className="w-8 h-px bg-gold" />
          </div>
          <h2 className="font-serif text-dark text-4xl md:text-5xl font-bold mb-4">
            Profesionales con vocación<br />
            <em className="font-light" style={{ color: '#5a5a58' }}>y trayectoria</em>
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {equipo.map((m, i) => (
            <motion.div
              key={m.nombre}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 + i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-dark/7 transition-shadow duration-300 hover:shadow-xl hover:shadow-dark/10 flex flex-col"
            >
              {/* Header band */}
              <div
                className="px-7 pt-8 pb-6 flex flex-col items-center text-center relative overflow-hidden"
                style={{ background: 'linear-gradient(145deg, #2a1a08, #1D1D1B)' }}
              >
                {/* Decorative circle */}
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full border border-gold/10 pointer-events-none" />

                <Avatar foto={m.foto} iniciales={m.iniciales} />

                <h3 className="font-serif text-white text-xl font-semibold mb-1">{m.nombre}</h3>
                <p className="text-gold text-xs font-bold tracking-widest uppercase mb-1">{m.cargo}</p>
                <p className="text-white/45 text-xs italic">{m.especialidad}</p>
              </div>

              {/* Body */}
              <div className="px-7 py-6 flex flex-col flex-1">
                <p className="text-dark/60 text-sm leading-relaxed flex-1 mb-5">{m.bio}</p>
                <a
                  href={m.linkedin}
                  className="inline-flex items-center gap-2 text-dark/35 hover:text-gold text-xs font-bold tracking-wider uppercase transition-colors"
                >
                  <ExternalLink size={13} /> LinkedIn
                </a>
              </div>
            </motion.div>
          ))}
        </div>        
      </div>
    </section>
  )
}
