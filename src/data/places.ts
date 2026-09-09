/**
 * Lugares y atractivos de la zona (sección "Descubre Cangallo").
 *
 * Solo se listan lugares con información verificada en fuentes públicas
 * (Wikipedia, Municipalidad Provincial de Cangallo). No se inventan datos.
 */

export interface Place {
  id: string
  name: string
  description: string
  image: string
  alt: string
  mapUrl?: string
}

export const places: Place[] = [
  {
    id: 'plaza-cangallo',
    name: 'Plaza de Armas de Cangallo',
    description:
      'La plaza principal de la ciudad, centro de la vida social y de las celebraciones locales. La Municipalidad Provincial de Cangallo realiza labores permanentes de conservación de la plaza.',
    image: '/images/cangallo/entrada-cangallo.jpg',
    alt: 'Cangallo Ayacucho, capital de la provincia',
    mapUrl: 'https://maps.app.goo.gl/uA15zSYtttNDLp3i7',
  },
  {
    id: 'cascadas-cangallo',
    name: 'Cascadas de Cangallo',
    description:
      'Caídas de agua en los ríos de la zona (Pumapaqcha, Batan y Qorimaqma), conocidas como uno de los principales atractivos naturales de la provincia.',
    image: '/images/cangallo/rio-chanquilmayu.jpg',
    alt: 'Paisaje natural de Cangallo Ayacucho',
  },
  {
    id: 'pampa-galeras',
    name: 'Reserva Nacional Pampa Galeras',
    description:
      'Área natural protegida de Ayacucho, principal centro de conservación de vicuñas del Perú, con sus característicos paisajes altoandinos.',
    image: '/images/cangallo/pampa-galeras-01.jpg',
    alt: 'Paisaje natural de la reserva Pampa Galeras en Ayacucho',
  },
  {
    id: 'altiplano-cangallo',
    name: 'Altiplanos y paisajes andinos',
    description:
      'Extensos paisajes de sierra y puna alrededor de la provincia de Cangallo, con lagunas y formaciones naturales de la región.',
    image: '/images/cangallo/ayacucho-altiplano.jpg',
    alt: 'Paisaje natural de Cangallo Ayacucho',
  },
  {
    id: 'vicunas-hualla',
    name: 'Vicuñas de los Morochucos',
    description:
      'En los distritos de la provincia de Cangallo viven los Morochucos, y sus pampas albergan camélidos como las vicuñas en su hábitat natural.',
    image: '/images/cangallo/vicunas-hualla.jpg',
    alt: 'Vicuñas en los Morochucos Ayacucho',
  },
]