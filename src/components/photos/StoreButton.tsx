import { appStoreUrl, type PhotosCopy } from '@/data/photos'
import styles from './photos.module.css'

/** Mientras la app no esté publicada es solo un aviso: sin enlace y sin insignia oficial. */
export default function StoreButton({ t }: { t: PhotosCopy }) {
  if (!appStoreUrl) return <span className={styles.soon}>{t.closing.soon}</span>
  return (
    <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className={styles.storeLink}>
      {t.closing.download}
    </a>
  )
}
