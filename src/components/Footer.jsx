import { MapPin, Phone } from "lucide-react"
import { BsInstagram } from 'react-icons/bs'

const serviciosLinks = ['Derecho Penal', 'Derecho de Familia', 'Derecho Laboral', 'Sucesiones', 'Accidentes de Tránsito', 'Civil y Comercial']

const logoInstagram = <BsInstagram size={22} />

const telefono = import.meta.env.VITE_PHONE

const svgWhatsapp=<svg viewBox="0 0 24 24" width="22" height="28" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg> 

const contactoLinks = [
  { icon: <MapPin />, label: 'Mitre 132, Concordia', href: '#' },
  { icon: <Phone />, label: '345 439-0040', href: 'tel:+5493454390040' },
  { icon: svgWhatsapp, label: ' WhatsApp 24hs', href: 'https://wa.me/5493454390040' },
  { icon: logoInstagram, labels: [
    { label: ' @abogadosdeconcordia', href: 'https://instagram.com/abogadosdeconcordia' },
    { label: ' @abogadambg', href: 'https://instagram.com/abogadambg' }
  ]},
]

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/12">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <img src="/logo-light.png" alt="MBG & Asociados" className="h-16 mb-5 object-contain rounded-md" />
            <p className="text-white/35 text-sm leading-relaxed mb-4">
              Estudio jurídico líder en Concordia, Entre Ríos. +271 clientes nos confían sus casos. Atención las 24 horas.
            </p>
            {/* <p className="text-white/25 text-xs">
              Mat. Colegio de la Abogacía de Entre Ríos - Sección Concordia.
            </p> */}
          </div>

          {/* Servicios */}
          <div>
            <p className="text-white/30 text-xs font-bold tracking-widest uppercase mb-5">Servicios</p>
            <div className="space-y-2">
              {serviciosLinks.map(s => (
                <a key={s} href="#servicios" className="block text-white/50 text-sm hover:text-gold transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <p className="text-white/30 text-xs font-bold tracking-widest uppercase mb-5">Contacto</p>
            <div className="space-y-2">
              {contactoLinks.map(c => (
                <div key={c.label || 'instagram'}>
                  {c.labels ? (
                    <div className="space-y-1">
                      {c.labels.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-white/50 text-sm hover:text-gold transition-colors"
                        >
                          {idx === 0 ? (
                            <span className="text-gold flex-shrink-0">{c.icon}</span>
                          ) : (
                            <span className="w-[22px] flex-shrink-0" />
                          )}
                          {item.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-white/50 text-sm hover:text-gold transition-colors"
                    >
                      {c.icon && <span className="text-gold flex-shrink-0">{c.icon}</span>}
                      {c.label}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} MBG & Asociados Estudio Jurídico. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs">Concordia, Entre Ríos, Argentina</p>
        </div>
      </div>
    </footer>
  )
}
