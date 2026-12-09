import type { ReactNode } from 'react'
import styles from './photos.module.css'

/**
 * iPhone con el marco real. El contenido va detrás del marco, en el hueco transparente
 * de la pantalla; el marco no intercepta el puntero. Dentro, 1cqw = 1% del ancho del teléfono.
 */
export default function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`${styles.phone} ${className}`}>
      <div className={styles.phoneScreen}>{children}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/photos/iphone-frame.webp" alt="" width={735} height={1500} className={styles.phoneFrame} draggable={false} />
    </div>
  )
}
