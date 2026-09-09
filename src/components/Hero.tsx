import { siteConfig } from '@/config/site'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { WhatsAppButton } from './WhatsAppButton'

export function Hero() {
  return (
    <section id="inicio" className="relative">
      <div className="relative h-[88svh] min-h-[540px] w-full">
        {/* Foto de fondo (paisaje real de la región Ayacucho).
            Reemplazar por foto real del hospedaje en /public/images/hospedaje/ */}
        <img
          src="/images/cangallo/ayacucho-altiplano.jpg"
          alt="Paisaje natural de Cangallo Ayacucho"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
            Hospedaje en {siteConfig.city}, {siteConfig.region}
          </p>

          <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>

          <p className="mt-3 font-display text-xl font-semibold uppercase tracking-[0.18em] text-brand-200 sm:text-2xl">
            {siteConfig.name}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Consulta disponibilidad y realiza tu reserva directamente por
            WhatsApp.
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <WhatsAppButton
              message={messages.reservation}
              className="w-full sm:w-auto"
            />
            <a
              href={siteConfig.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50 sm:w-auto"
              aria-label="Ver la ubicación de Hospedaje Buenos Aires en Google Maps"
            >
              <Icon name="map-pin" className="h-5 w-5" />
              Ver ubicación
            </a>
          </div>
        </div>

        {/* Indicador de scroll */}
        <a
          href="#presentacion"
          aria-label="Bajar a la presentación"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
        >
          <span className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-current p-1.5">
            <span className="h-2 w-1 animate-bounce rounded-full bg-current" />
          </span>
        </a>
      </div>
    </section>
  )
}