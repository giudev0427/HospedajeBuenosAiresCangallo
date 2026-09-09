import { places } from '@/data/places'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'
import { WhatsAppButton } from './WhatsAppButton'

export function Discover() {
  return (
    <section id="descubre" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Conoce Cangallo"
          title="Descubre Cangallo"
          description={`Quédate en Hospedaje Buenos Aires y descubre los paisajes, plazas y atractivos de ${'Cangallo'}, Ayacucho.`}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <article
              key={place.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-terra-100">
                <img
                  src={place.image}
                  alt={place.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-brand-900">
                  {place.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {place.description}
                </p>
                <div className="mt-5 flex-1" />
                {place.mapUrl ? (
                  <a
                    href={place.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                    aria-label={`Ver ubicación de ${place.name}`}
                  >
                    Ver ubicación
                    <Icon name="external" className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="text-sm font-medium text-slate-400">
                    Consulta más información por WhatsApp
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <WhatsAppButton
            message={messages.info}
            variant="outline"
            label="Consultar sobre Cangallo por WhatsApp"
          >
            Consultar por WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}