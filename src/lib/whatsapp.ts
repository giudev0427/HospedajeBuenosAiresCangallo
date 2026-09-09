import { siteConfig } from '@/config/site'

/**
 * Genera un enlace de WhatsApp con un mensaje predefinido.
 *
 * Uso:
*   whatsappUrl('Hola, quisiera reservar una habitación.')
 *   → https://wa.me/51925771480?text=Hola%2C%20quisiera%20reservar...
 */
export function whatsappUrl(message: string): string {
  const base = `https://wa.me/${siteConfig.phone.whatsapp}`
  const text = encodeURIComponent(message)
  return `${base}?text=${text}`
}

export const messages = {
  reservation: siteConfig.whatsappMessages.reservation,
  rooms: siteConfig.whatsappMessages.rooms,
  info: siteConfig.whatsappMessages.info,
} as const

/** Enlace estándar de reserva con el mensaje predefinido. */
export const reservationUrl = (): string =>
  whatsappUrl(messages.reservation)
