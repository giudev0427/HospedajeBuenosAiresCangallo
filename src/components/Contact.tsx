import { siteConfig } from '@/config/site'
import { messages, whatsappUrl } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section id="contacto" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contacto"
          title="Contacta con nosotros"
          description="Escríbenos por WhatsApp y te responderemos a la brevedad."
        />

        <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 via-white to-terra-50 shadow-card">
          <div className="p-8 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-brand-900">
              {siteConfig.name}
            </h3>

            <div className="mt-6 space-y-4">
              <p className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
                  <Icon name="map-pin" className="h-5 w-5" />
                </span>
                <span className="leading-relaxed">
                  Dirección:
                  <br />
                  <span className="font-medium">
                    {siteConfig.address.street}, {siteConfig.address.city}{' '}
                    {siteConfig.address.postalCode}, {siteConfig.address.country}
                  </span>
                </span>
              </p>
              <p className="flex items-center gap-3 text-slate-700">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-whatsapp-dark shadow-sm">
                  <Icon name="whatsapp" className="h-5 w-5" />
                </span>
                <span className="leading-relaxed">
                  WhatsApp:
                  <br />
                  <span className="font-medium">{siteConfig.phone.display}</span>
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl(messages.reservation)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 font-semibold text-white shadow-lg shadow-whatsapp/25 transition-colors hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                Escribir por WhatsApp
              </a>
              <a
                href={siteConfig.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-brand-900 px-6 py-3.5 font-semibold text-brand-900 transition-colors hover:bg-brand-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <Icon name="map-pin" className="h-5 w-5" />
                Ver en Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}