import { rooms } from '@/data/rooms'
import { messages } from '@/lib/whatsapp'

import { Icon } from './Icon'
import { PlaceholderImage } from './PlaceholderImage'
import { SectionHeading } from './SectionHeading'
import { WhatsAppButton } from './WhatsAppButton'

export function Rooms() {
  const hasRooms = rooms.length > 0

  return (
    <section
      id="habitaciones"
      className="bg-terra-50/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Alojamiento"
          title="Nuestras habitaciones"
          description={hasRooms ? undefined : 'Aún publicaremos los tipos de habitación.'}
        />

        {hasRooms ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <article
                key={room.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-soft"
              >
                <PlaceholderImage
                  src={room.image ?? '/images/hospedaje/default-room.jpg'}
                  alt={room.alt}
                  aspect="aspect-[4/3]"
                  placeholderText="Foto de la habitación próximamente"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-brand-900">
                    {room.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {room.description}
                  </p>
                  {room.features.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {room.features.map((f) => (
                        <li
                          key={f}
                          className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800"
                        >
                          <Icon name="bed" className="h-3.5 w-3.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  {room.price && (
                    <p className="mt-4 text-lg font-bold text-brand-700">
                      {room.price}
                    </p>
                  )}
                  <div className="mt-5 flex-1" />
                  <WhatsAppButton
                    message={messages.rooms}
                    variant="small"
                    className="w-full"
                    label={`Consultar disponibilidad de ${room.name}`}
                  >
                    Consultar disponibilidad
                  </WhatsAppButton>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-brand-200 bg-white p-10 text-center sm:p-14">
            <span className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Icon name="bed" className="h-8 w-8" />
            </span>
            <h3 className="font-display text-2xl font-bold text-brand-900">
              Consulta nuestras opciones de alojamiento
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Los tipos de habitación y precios se publicarán próximamente.
              Escríbenos por WhatsApp para conocer la disponibilidad actual.
            </p>
            <WhatsAppButton
              message={messages.rooms}
              className="mt-7"
              label="Consultar disponibilidad de habitaciones"
            >
              Consultar disponibilidad
            </WhatsAppButton>
          </div>
        )}
      </div>
    </section>
  )
}