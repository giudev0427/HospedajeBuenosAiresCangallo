/**
 * Configuración central del sitio.
 *
 * TODO: los datos del negocio viven aquí. Modifica este archivo
 * para cambiar nombre, teléfono, dirección, redes, habitaciones,
 * servicios y fotografías sin tocar el resto del código.
 */

export const siteConfig = {
  name: 'Hospedaje Buenos Aires',
  shortName: 'Hospedaje BA',
  tagline: 'Tu lugar para descansar en Cangallo',
  city: 'Cangallo',
  region: 'Ayacucho',
  country: 'Perú',
  address: {
    street: 'Av. Argentina 427',
    city: 'Cangallo',
    postalCode: '05401',
    region: 'Ayacucho',
    country: 'Perú',
  },
  phone: {
    display: '925 771 480',
    tel: '+51925771480',
    whatsapp: '51925771480',
  },
  links: {
    facebook:
      'https://www.facebook.com/people/Hospedaje-BuenosAires/pfbid02ziaPU3bti68yLxLtpfFk8ZAyCgNMWFkJWgXgGqgWxSakX2dJEMF48hy1vuD763itl/',
    googleMaps: 'https://maps.app.goo.gl/uA15zSYtttNDLp3i7',
  },
  whatsappMessages: {
    reservation:
      'Hola, quisiera consultar disponibilidad y realizar una reserva en Hospedaje Buenos Aires.',
    rooms: 'Hola, quisiera conocer las habitaciones disponibles en Hospedaje Buenos Aires.',
    info: 'Hola, quisiera obtener información sobre Hospedaje Buenos Aires.',
  },
  seo: {
    title: 'Hospedaje Buenos Aires | Alojamiento en Cangallo',
    description:
      'Conoce Hospedaje Buenos Aires en Cangallo. Consulta disponibilidad y realiza tu reserva directamente por WhatsApp.',
    keywords: [
      'hospedaje en Cangallo',
      'alojamiento en Cangallo',
      'Hospedaje Buenos Aires',
      'hospedaje en Ayacucho',
      'Cangallo',
      'Ayacucho',
      'hospedaje Cangallo',
      'alojamiento Cangallo',
    ],
  },
} as const

export type SiteConfig = typeof siteConfig