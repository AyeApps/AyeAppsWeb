import type { ReactNode } from 'react'
import { screenSrc, SHOT, type Crop, type ScreenName } from './screens'
import styles from './kitchen.module.css'

/** El marco real va encima; lo que se pase como hijo queda en el hueco de la pantalla. */
export function PhoneShell({ children }: { children: ReactNode }) {
  return (
    <>
      <div className={styles.phoneScreen}>{children}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/kitchen/iphone-frame.webp" alt="" width={882} height={1800} className={styles.phoneFrame} draggable={false} />
    </>
  )
}

interface PhoneProps {
  screen: ScreenName
  /** Vacío = decorativa u ya anunciada en otro lado. */
  alt: string
  priority?: boolean
  className?: string
}

export default function Phone({ screen, alt, priority = false, className = '' }: PhoneProps) {
  return (
    <div className={`${styles.phone} ${className}`}>
      <PhoneShell>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screenSrc(screen)}
          alt={alt}
          aria-hidden={alt ? undefined : true}
          width={990}
          height={2151}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className={styles.shot}
        />
      </PhoneShell>
    </div>
  )
}

/** Un pedazo de la captura: los mismos píxeles, recortados. */
export function ScreenCrop({ screen, crop }: { screen: ScreenName; crop: Crop }) {
  return (
    <div className={styles.crop} style={{ aspectRatio: `${crop.w} / ${crop.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={screenSrc(screen)}
        alt=""
        width={990}
        height={2151}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{
          width: `${(SHOT.w / crop.w) * 100}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </div>
  )
}
