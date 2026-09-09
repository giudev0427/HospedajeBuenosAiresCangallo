import { messages, whatsappUrl } from '@/lib/whatsapp'

import { Icon } from './Icon'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(messages.reservation)}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-50 inline-flex h-15 w-15 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl shadow-whatsapp/30 transition-all duration-300 hover:scale-110 hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
      aria-label="Reservar por WhatsApp"
    >
      <span
        className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-brand-900 px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        aria-hidden="true"
      >
        Reservar por WhatsApp
      </span>
      <Icon name="whatsapp" className="h-7 w-7" />
      <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-white" />
      </span>
    </a>
  )
}