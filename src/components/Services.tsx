import { services } from '@/data/services'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'
import { WhatsAppButton } from './WhatsAppButton'

const availableIcons: Record<string, string> = {
  wifi: 'wifi',
  parking: 'map-pin',
  'private-bath': 'door',
  tv: 'expand',
  breakfast: 'sparkle',
  laundry: 'sparkle',
  'hot-water': 'sparkle',
}

export function Services() {
  const hasServices = services.length > 0

  return (
    <section id="servicios" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Comodidades"
          title="Conoce nuestras comodidades"
          description="Consulta directamente con nosotros los servicios y comodidades disponibles."
        />

        {hasServices ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-terra-100 bg-terra-50/40 p-7 text-center transition-shadow hover:shadow-card"
              >
                <span className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  <Icon
                    name={(availableIcons[service.icon] ?? 'sparkle') as never}
                    className="h-7 w-7"
                  />
                </span>
                <h3 className="font-semibold text-brand-900">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl bg-gradient-to-br from-brand-50 to-terra-50 p-10 text-center sm:p-12">
            <span className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-600 shadow-card">
              <Icon name="sparkle" className="h-8 w-8" />
            </span>
            <h3 className="font-display text-2xl font-bold text-brand-900">
              Servicios y comodidades
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Te contamos por WhatsApp qué servicios y comodidades están
              disponibles durante tu estadía en {`Cangallo`}.
            </p>
            <WhatsAppButton
              message={messages.info}
              className="mt-7"
              label="Consultar servicios disponibles"
            >
              Consultar por WhatsApp
            </WhatsAppButton>
          </div>
        )}
      </div>
    </section>
  )
}