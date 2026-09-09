import { useCallback, useEffect, useState } from 'react'

import { galleryPhotos, type GalleryPhoto } from '@/data/gallery'
import { cn } from '@/lib/cn'

import { Icon } from './Icon'
import { PlaceholderImage } from './PlaceholderImage'
import { SectionHeading } from './SectionHeading'

const categories: Array<{
  id: GalleryPhoto['category']
  label: string
}> = [
  { id: 'hospedaje', label: 'Hospedaje Buenos Aires' },
  { id: 'cangallo', label: 'Cangallo y sus paisajes' },
]

export function Gallery() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryPhoto['category']>('hospedaje')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [zoom, setZoom] = useState(false)

  const photos = galleryPhotos.filter((p) => p.category === activeCategory)

  const close = useCallback(() => {
    setLightboxIndex(null)
    setZoom(false)
  }, [])

  const next = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % photos.length,
    )
    setZoom(false)
  }, [photos.length])

  const prev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + photos.length) % photos.length,
    )
    setZoom(false)
  }, [photos.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightboxIndex, close, next, prev])

  const current: GalleryPhoto | null =
    lightboxIndex !== null ? photos[lightboxIndex] : null

  return (
    <section
      id="galeria"
      className="bg-terra-50/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Galería"
          title="Fotografías"
          description="Explora el hospedaje y los paisajes de Cangallo, Ayacucho."
        />

        {/* Selector de categoría */}
        <div
          className="mb-10 flex justify-center gap-2"
          role="tablist"
          aria-label="Categorías de la galería"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => {
                setActiveCategory(cat.id)
                setLightboxIndex(null)
              }}
              className={cn(
                'rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                activeCategory === cat.id
                  ? 'bg-brand-900 text-white'
                  : 'bg-white text-slate-700 hover:bg-brand-50',
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          className={cn(
            'grid grid-cols-2 gap-3 sm:gap-4',
            activeCategory === 'hospedaje'
              ? 'sm:grid-cols-2 lg:grid-cols-4'
              : 'sm:grid-cols-3 lg:grid-cols-4',
          )}
        >
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => {
                setLightboxIndex(index)
                setZoom(false)
              }}
              className="group relative block overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              aria-label={`Ampliar fotografía: ${photo.alt}`}
            >
              {photo.isPlaceholder ? (
                <PlaceholderImage
                  src={photo.src}
                  alt={photo.alt}
                  aspect="aspect-square lg:aspect-[4/3]"
                  placeholderText="Foto del hospedaje próximamente"
                />
              ) : (
                <div className="aspect-square overflow-hidden bg-terra-100 lg:aspect-[4/3]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
                <Icon
                  name="zoom"
                  className="h-8 w-8 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
          Las fotografías del hospedaje se mostrarán próximamente. Las
          fotografías de Cangallo provienen de Wikimedia Commons.
        </p>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Visor de fotografías"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Cerrar visor"
          >
            <Icon name="close" className="h-6 w-6" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  prev()
                }}
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6"
                aria-label="Fotografía anterior"
              >
                <Icon name="chevron-left" className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  next()
                }}
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6"
                aria-label="Siguiente fotografía"
              >
                <Icon name="chevron-right" className="h-6 w-6" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setZoom(!zoom)
            }}
            className={cn(
              'relative flex max-h-full max-w-full items-center justify-center transition-transform duration-300 focus-visible:outline-none',
              zoom && 'scale-[1.85] overflow-auto',
            )}
            aria-label={zoom ? 'Reducir fotografía' : 'Ampliar fotografía'}
          >
            {current.isPlaceholder ? (
              <div className="max-h-[80svh] w-[min(92vw,52rem)]">
                <PlaceholderImage
                  src={current.src}
                  alt={current.alt}
                  className="rounded-xl"
                  placeholderText="Foto del hospedaje próximamente"
                />
              </div>
            ) : (
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[80svh] max-w-[min(92vw,64rem)] rounded-lg object-contain"
              />
            )}
          </button>

          <p className="absolute bottom-5 left-1/2 z-10 w-full max-w-xl -translate-x-1/2 px-6 text-center text-sm text-white/80">
            {current.alt}
            {current.isPlaceholder &&
              ' · Reemplazar con una fotografía real del hospedaje'}
          </p>
        </div>
      )}
    </section>
  )
}