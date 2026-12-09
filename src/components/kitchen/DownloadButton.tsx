import { appStoreUrl } from '@/data/kitchen'
import styles from './kitchen.module.css'

interface Props {
  lang: 'es' | 'en'
  label: string
  /** Sobre naranja la insignia va negra en los dos temas. */
  forceBlack?: boolean
}

/** Insignia oficial de Apple: negra en claro, blanca en oscuro (sin modificarla; alto mínimo 40px). */
export default function DownloadButton({ lang, label, forceBlack = false }: Props) {
  return (
    <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.badge}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/kitchen/badges/appstore-${lang}-black.svg`}
        alt={label}
        width={160}
        height={53}
        className={`h-[53px] w-auto ${forceBlack ? '' : '[.dark_&]:hidden'}`}
      />
      {!forceBlack && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/kitchen/badges/appstore-${lang}-white.svg`}
          alt=""
          aria-hidden="true"
          width={160}
          height={53}
          className="hidden h-[53px] w-auto [.dark_&]:block"
        />
      )}
    </a>
  )
}
