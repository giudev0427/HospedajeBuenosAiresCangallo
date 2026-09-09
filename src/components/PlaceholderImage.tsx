/**
 * Imagen con placeholder.
 *
 * Si la imagen aún no existe (las fotos reales del hospedaje aún no
 * han sido proporcionadas), muestra un placeholder elegante que deja
 * claro que la fotografía real debe reemplazarse.
 *
 * Para activar la foto real, coloca el archivo en /public/images/
 * con el nombre indicado en `src` — este componente lo detecta
 * automáticamente.
 */

import { useState } from 'react'

import { cn } from '@/lib/cn'
import { Icon } from './Icon'

interface PlaceholderImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  aspect?: string
  placeholderText?: string
}

export function PlaceholderImage({
  src,
  alt,
  className,
  imgClassName,
  aspect = 'aspect-[4/3]',
  placeholderText = 'Fotografía del hospedaje próximamente',
}: PlaceholderImageProps) {
  const [failed, setFailed] = useState(false)

  // Si la imagen existe (el propietario la colocó en public/images),
  // se muestra; si no, placeholder elegante.
  return (
    <div className={cn('relative overflow-hidden bg-terra-100', aspect, className)}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105',
            imgClassName,
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt}. ${placeholderText}.`}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-terra-100 via-brand-50 to-terra-200 p-6 text-center"
        >
          <Icon name="camera" className="h-10 w-10 text-brand-400/70" />
          <p className="text-sm font-semibold text-brand-900/80">
            {placeholderText}
          </p>
          <p className="max-w-[22ch] text-xs leading-relaxed text-brand-700/60">
            Reemplazar con una fotografía real del hospedaje
          </p>
        </div>
      )}
    </div>
  )
}