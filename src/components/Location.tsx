import { siteConfig } from '@/config/site'
import { cn } from '@/lib/cn'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'
import { WhatsAppButton } from './WhatsAppButton'

export function Location() {
  return (
    <section
      id="ubicacion"
      className="bg-terra-50/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ubicación"
          title="¿Dónde estamos?"
          description="En pleno centro de Cangallo, Ayacucho."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-card">
            <div className="relative h-full min-h-[320px]">
              <iframe
                title="Ubicación de Hospedaje Buenos Aires en Cangallo, Ayacucho"
                src="https://www.google.com/maps?q=Av.+Argentina+427,+Cangallo+05401,+Peru&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="font-display text-2xl font-bold text-brand-900">
              {siteConfig.name}
            </h3>
            <address className="mt-4 space-y-3 text-base not-italic leading-relaxed text-slate-700">
              <p className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <Icon name="map-pin" className="h-4.5 w-4.5" />
                </span>
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city} {siteConfig.address.postalCode}
                  <br />
                  {siteConfig.address.region}, {siteConfig.address.country}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp-dark">
                  <Icon name="whatsapp" className="h-4.5 w-4.5" />
                </span>
                <span>
                  Teléfono / WhatsApp: {siteConfig.phone.display}
                </span>
              </p>
            </address>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-900 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <Icon name="map-pin" className="h-5 w-5" />
                Cómo llegar
              </a>
              <WhatsAppButton
                message={messages.reservation}
                variant="outline"
                className={cn('py-3.5')}
                label="Escribir por WhatsApp"
              >
                Escribir por WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}