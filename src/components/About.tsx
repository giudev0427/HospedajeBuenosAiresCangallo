import { siteConfig } from '@/config/site'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { WhatsAppButton } from './WhatsAppButton'

const highlights = [
  {
    title: 'Ubicación céntrica',
    text: `Av. Argentina 427, en el centro de ${siteConfig.city}.`,
    icon: 'map-pin' as const,
  },
  {
    title: 'Atención por WhatsApp',
    text: 'Consulta disponibilidad y reserva de forma rápida y directa.',
    icon: 'whatsapp' as const,
  },
  {
    title: 'En Ayacucho',
    text: 'En plena provincia de Cangallo, capital de la heroica provincia.',
    icon: 'sparkle' as const,
  },
]

export function About() {
  return (
    <section id="presentacion" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-600">
              Bienvenido
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
              Bienvenido a {siteConfig.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Un espacio pensado para quienes buscan un lugar donde alojarse
              durante su visita a {siteConfig.city}. Consulta nuestra
              disponibilidad, habitaciones y opciones de alojamiento
              directamente con nosotros.
            </p>
            <div className="mt-4">
              <WhatsAppButton
                message={messages.info}
                variant="outline"
                label="Consultar por WhatsApp"
              >
                Consultar por WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-terra-100 bg-terra-50/60 p-6 transition-shadow hover:shadow-card"
              >
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  <Icon name={h.icon} className="h-6 w-6" />
                </span>
                <h3 className="font-semibold text-brand-900">{h.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {h.text}
                </p>
              </div>
            ))}

            <div className="flex flex-col items-start justify-center rounded-2xl bg-brand-900 p-6 text-white">
              <p className="font-display text-2xl font-bold">925 771 480</p>
              <p className="mt-1 text-sm text-brand-200">
                Escríbenos cuando quieras
              </p>
              <WhatsAppButton
                message={messages.reservation}
                variant="small"
                className="mt-4"
                label="Reservar por WhatsApp"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}