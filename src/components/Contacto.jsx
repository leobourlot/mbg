import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Clock, AtSign, Send, Mail, MessageCircle, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react'
import { AiOutlineInstagram } from 'react-icons/ai'
import { BsInstagram, BsFacebook, BsTiktok, BsLinkedin } from 'react-icons/bs'
import * as emailjs from '@emailjs/browser'


function Field({ label, as: Tag = 'input', type = 'text', ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label className="block text-xs font-bold tracking-widest uppercase text-white/40 mb-2">
        {label}
      </label>
      <Tag
        type={type}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full bg-white/5 border rounded px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-200 ${focused ? 'border-gold/60 bg-white/8' : 'border-white/10'
          } ${Tag === 'textarea' ? 'resize-y min-h-[110px]' : ''}`}
        {...props}
      />
    </div>
  )
}

export default function Contacto() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    area: '',
    consulta: '',
  })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // 'success' | 'error' | null

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Faltan credenciales de EmailJS en el archivo .env')
      }

      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          nombre: formData.nombre,
          telefono: formData.telefono,
          area: formData.area || 'No especificada',
          consulta: formData.consulta,
        },
        publicKey
      )

      if (response.status === 200) {
        setStatus('success')
        setFormData({ nombre: '', telefono: '', area: '', consulta: '' })
      } else {
        throw new Error('Respuesta inesperada de EmailJS')
      }
    } catch (err) {
      console.error('Error al enviar consulta:', err)
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const info = [
    { icon: MapPin, label: 'Ubicación', value: 'Mitre 132, Concordia, Entre Ríos 3200 - Frente a Tribunales' },
    { icon: Phone, label: 'Teléfono / WhatsApp', value: '+54 9 345 439-0040', href: 'tel:+5493454390040' },
    { icon: Clock, label: 'Disponibilidad', value: 'Atención 24 horas, todos los días' },
    {
      icon: BsInstagram,
      label: 'Instagram',
      values: [
        { value: '@abogadosdeconcordia', href: 'https://instagram.com/abogadosdeconcordia' },
        { value: '@abogadambg', href: 'https://instagram.com/abogadambg' }
      ]
    },
  ]

  return (
    <section
      id="contacto"
      ref={ref}
      className="py-24 px-6"
      style={{ background: 'radial-gradient(ellipse at 30% 60%, #3d2a10 0%, #2a1a08 35%, #1D1D1B 70%)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="font-serif text-white text-4xl md:text-5xl font-bold mb-3">
            Contactate con nosotros
          </h2>
          <div className="w-12 h-0.5 bg-gold mb-4" />
          <p className="text-white/45 text-sm max-w-md leading-relaxed">
            Estamos disponibles para escucharte. La primera consulta es el primer paso para resolver tu problema legal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {info.map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-10 h-10 border border-gold/35 rounded flex items-center justify-center shrink-0">
                  <item.icon size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-white/35 text-xs font-bold tracking-widest uppercase mb-1">{item.label}</p>
                  {item.values ? (
                    <div className="space-y-1">
                      {item.values.map((v, idx) => (
                        <a key={idx} href={v.href} className="text-white/80 text-sm hover:text-gold transition-colors block">
                          {v.value}
                        </a>
                      ))}
                    </div>
                  ) : item.href ? (
                    <a href={item.href} className="text-white/80 text-sm hover:text-gold transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white/80 text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            {/* <div className="pt-6 border-t border-white/8">
              <p className="text-white/30 text-xs font-bold tracking-widest uppercase mb-4">Redes sociales</p>
              <div className="flex gap-3 flex-wrap">
                {[
                  { label: 'Instagram', icon: <BsInstagram />, href: 'https://instagram.com/abogadambg' },
                  { label: 'Facebook', icon: <BsFacebook />, href: '#' },
                  { label: 'TikTok', icon: <BsTiktok  />, href: '#' },
                  { label: 'LinkedIn', icon: <BsLinkedin  />, href: '#' },
                ].map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    title={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-gold/25 rounded flex items-center justify-center text-white/40 hover:border-gold hover:text-gold hover:bg-gold/8 transition-all text-xs font-bold uppercase"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div> */}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white/4 border border-white/8 rounded-xl p-8"
          >
            <h3 className="font-serif text-gold text-2xl font-semibold mb-6">Envianos tu consulta</h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              <Field
                label="Nombre completo"
                name="nombre"
                required
                placeholder="Tu nombre"
                value={formData.nombre}
                onChange={handleChange}
              />

              <Field
                label="Teléfono / WhatsApp"
                type="tel"
                name="telefono"
                required
                placeholder="Tu número de contacto"
                value={formData.telefono}
                onChange={handleChange}
              />

              {/* Select área */}
              <div>
                <label className="block text-xs font-bold tracking-widest uppercase text-white/40 mb-2">
                  Área Legal
                </label>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  className="w-full border border-white/10 rounded px-4 py-3 text-white/70 text-sm outline-none focus:border-[#CBA773]/60 transition-all"
                  style={{ background: '#1D1D1B' }}
                >
                  <option value="">Seleccioná el área</option>
                  {[
                    'Derecho Penal',
                    'Derecho de Familia',
                    'Derecho Laboral',
                    'Sucesiones y Herencias',
                    'Accidentes de Tránsito',
                    'Civil y Comercial',
                    'Otra consulta',
                  ].map((o) => (
                    <option key={o} value={o} style={{ background: '#1D1D1B' }}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <Field
                label="Tu consulta"
                as="textarea"
                name="consulta"
                required
                placeholder="Describí brevemente tu situación..."
                value={formData.consulta}
                onChange={handleChange}
              />

              {/* Botón enviar */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[#CBA773] hover:bg-[#dfc090] disabled:opacity-60 text-[#1D1D1B] font-bold text-xs tracking-widest uppercase py-4 rounded transition-all duration-250 hover:-translate-y-px hover:shadow-lg hover:shadow-[#CBA773]/30"
              >
                <Send size={14} />
                {loading ? 'Enviando...' : 'Enviar Consulta →'}
              </button>

              {/* Feedback de éxito */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 bg-green-900/30 border border-green-500/30 rounded-lg px-4 py-3"
                >
                  <CheckCircle size={18} className="text-green-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-300 text-sm font-semibold">¡Consulta enviada!</p>
                    <p className="text-green-400/70 text-xs mt-0.5">
                      Nos comunicaremos a la brevedad, generalmente dentro de las 24 horas hábiles.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Feedback de error */}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 bg-red-900/30 border border-red-500/30 rounded-lg px-4 py-3"
                >
                  <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-300 text-sm font-semibold">No se pudo enviar</p>
                    <p className="text-red-400/70 text-xs mt-0.5">
                      Por favor intentá nuevamente o contactanos directamente por WhatsApp.
                    </p>
                  </div>
                </motion.div>
              )}

              <p className="text-white/20 text-xs text-center">
                Sus datos son confidenciales y no serán compartidos con terceros.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
