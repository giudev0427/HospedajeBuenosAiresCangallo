/**
 * Galería de fotografías.
 *
 * Dos categorías:
 *  - "hospedaje": fotografías del Hospedaje Buenos Aires.
 *    Actualmente usa placeholders elegantes (no son fotos reales).
 *    Reemplázalos colocando las fotos reales en /public/images/hospedaje/
 *    y actualizando la entrada correspondiente.
 *  - "cangallo": fotografías reales de Cangallo y sus paisajes
 *    (fuentes y atribución en data/photoSources.ts).
 */

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  category: 'hospedaje' | 'cangallo'
  isPlaceholder?: boolean
}

export const galleryPhotos: GalleryPhoto[] = [
  // --- Hospedaje Buenos Aires (placeholders) ---
  {
    id: 'hospedaje-portada',
    src: '/images/hospedaje/hospedaje-portada.jpg',
    alt: 'Hospedaje Buenos Aires en Cangallo Ayacucho',
    category: 'hospedaje',
    isPlaceholder: true,
  },
  {
    id: 'hospedaje-fachada',
    src: '/images/hospedaje/hospedaje-fachada.jpg',
    alt: 'Fachada de Hospedaje Buenos Aires en Cangallo',
    category: 'hospedaje',
    isPlaceholder: true,
  },
  {
    id: 'hospedaje-recepcion',
    src: '/images/hospedaje/hospedaje-recepcion.jpg',
    alt: 'Recepción de Hospedaje Buenos Aires en Cangallo',
    category: 'hospedaje',
    isPlaceholder: true,
  },
  {
    id: 'hospedaje-habitacion',
    src: '/images/hospedaje/hospedaje-habitacion.jpg',
    alt: 'Habitación de Hospedaje Buenos Aires en Cangallo',
    category: 'hospedaje',
    isPlaceholder: true,
  },

  // --- Cangallo y sus paisajes (fotos reales) ---
  {
    id: 'cangallo-entrada',
    src: '/images/cangallo/entrada-cangallo.jpg',
    alt: 'Entrada a Cangallo Ayacucho Perú',
    category: 'cangallo',
  },
  {
    id: 'cangallo-pampa-1',
    src: '/images/cangallo/pampa-galeras-01.jpg',
    alt: 'Paisaje natural de Cangallo Ayacucho',
    category: 'cangallo',
  },
  {
    id: 'cangallo-pampa-2',
    src: '/images/cangallo/pampa-galeras-02.jpg',
    alt: 'Paisaje andino de la región de Cangallo Ayacucho',
    category: 'cangallo',
  },
  {
    id: 'cangallo-pampa-3',
    src: '/images/cangallo/pampa-galeras-03.jpg',
    alt: 'Vicuñas en los paisajes de Ayacucho',
    category: 'cangallo',
  },
  {
    id: 'cangallo-pampa-4',
    src: '/images/cangallo/pampa-galeras-04.jpg',
    alt: 'Altiplano de Ayacucho cerca de Cangallo',
    category: 'cangallo',
  },
  {
    id: 'cangallo-altiplano',
    src: '/images/cangallo/ayacucho-altiplano.jpg',
    alt: 'Paisaje natural de Cangallo Ayacucho',
    category: 'cangallo',
  },
  {
    id: 'cangallo-rio',
    src: '/images/cangallo/rio-chanquilmayu.jpg',
    alt: 'Río en la provincia de Cangallo Ayacucho',
    category: 'cangallo',
  },
  {
    id: 'cangallo-vicunas',
    src: '/images/cangallo/vicunas-hualla.jpg',
    alt: 'Vicuñas en Hualla Ayacucho',
    category: 'cangallo',
  },
]