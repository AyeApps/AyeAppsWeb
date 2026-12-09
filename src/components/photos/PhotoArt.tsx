import type { ArtKey } from '@/data/photos'

/**
 * Las fotos de ejemplo de la portada, de cosas que todos tienen en el carrete.
 * Fotografías de Unsplash (licencia libre) y un recibo inventado, en public/photos/demo/ (600 x 880).
 */
export default function PhotoArt({ art, className, label }: { art: ArtKey; className?: string; label?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/photos/demo/${art}.webp`}
      alt={label ?? ''}
      width={600}
      height={880}
      draggable={false}
      decoding="async"
      className={className}
      style={{ objectFit: 'cover' }}
    />
  )
}
