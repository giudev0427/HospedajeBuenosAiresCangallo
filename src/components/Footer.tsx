import { siteConfig } from '@/config/site'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'

const footerLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#habitaciones', label: 'Habitaciones' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
]

export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5"
              aria-label="Hospedaje Buenos Aires — ir al inicio"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-500 bg-white/10 font-display text-lg font-bold">
                BA
              </span>
              <span className="font-display text-xl font-bold uppercase tracking-wide">
                {siteConfig.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-300">
              Alojamiento en {siteConfig.city.toLowerCase()},{' '}
              {siteConfig.region}. Consulta disponibilidad y reserva por
              WhatsApp.
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Enlaces
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-brand-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
                >
                  <Icon name="facebook" className="h-4 w-4" />
                  Facebook
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contacto
            </h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic leading-relaxed text-brand-300">
              <p>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city} {siteConfig.address.postalCode},{' '}
                {siteConfig.address.region}
                <br />
                {siteConfig.address.country}
              </p>
              <p>
                <a
                  href={`https://wa.me/${siteConfig.phone.whatsapp}?text=${encodeURIComponent(messages.reservation)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
                  aria-label={`Escribir por WhatsApp al ${siteConfig.phone.display}`}
                >
                  WhatsApp: +51 {siteConfig.phone.display}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-brand-400">
          <p>© 2026 {siteConfig.name}. Todos los derechos reservados.</p>
          <p className="mt-1.5">
            Las fotografías de {siteConfig.city} y Ayacucho provienen de
            Wikimedia Commons bajo licencias libres.
          </p>
        </div>
      </div>
    </footer>
  )
}