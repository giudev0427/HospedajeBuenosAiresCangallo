import { messages, whatsappUrl } from '@/lib/whatsapp'

import { WhatsAppButton } from './WhatsAppButton'

export function ReservationCTA() {
  return (
    <section id="reservar" className="relative overflow-hidden bg-brand-900 py-20 sm:py-28">
      {/* Decoración */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-800/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-brand-700/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-brand-300">
          Reserva directa
        </p>
        <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
          ¿Quieres reservar?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
          Consulta disponibilidad y realiza tu reserva directamente con
          nosotros.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppButton
            message={messages.reservation}
            className="w-full px-10 py-4 text-lg sm:w-auto"
          />
          <a
            href={whatsappUrl(messages.reservation)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900 sm:w-auto"
          >
            Ver número: 925 771 480
          </a>
        </div>
        <p className="mt-6 text-sm text-brand-300">
          Respuesta rápida · Atención directa con el hospedaje
        </p>
      </div>
    </section>
  )
}