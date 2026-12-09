import { BarChart3, Heart, Layers, Sparkles, Trash2, X } from 'lucide-react'
import { demoPhotos, screens, type PhotosCopy, type ScreenKey } from '@/data/photos'
import PhoneFrame from './PhoneFrame'
import PhotoArt from './PhotoArt'
import styles from './photos.module.css'

/** Un teléfono con una pantalla de la app: la captura real si hay ruta; si no, su dibujo. */
export default function AppScreen({ screen, t, className }: { screen: ScreenKey; t: PhotosCopy; className?: string }) {
  const src = screens[screen]
  return (
    <PhoneFrame className={className}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={t.screens.alts[screen]} width={1320} height={2868} loading="lazy" className={styles.shot} />
      ) : (
        <div className={styles.mock} role="img" aria-label={t.screens.alts[screen]}>
          <div className={styles.mockInner} aria-hidden="true">
            {screen === 'revisar' && <Review t={t} />}
            {screen === 'porBorrar' && <Flagged t={t} />}
            {screen === 'liberado' && <Freed t={t} />}
            {screen === 'estadisticas' && <Stats t={t} />}
          </div>
        </div>
      )}
    </PhoneFrame>
  )
}

export function TabBar({ t, active, badge }: { t: PhotosCopy; active: number; badge?: number }) {
  const icons = [Layers, Heart, Trash2, BarChart3]
  return (
    <div className={styles.tabBar}>
      {t.screens.tabs.map((label, i) => {
        const Icon = icons[i]
        return (
          <span key={label} className={i === active ? styles.tabActive : styles.tab}>
            <Icon />
            {label}
            {i === 2 && badge ? <b className={styles.tabBadge}>{badge}</b> : null}
          </span>
        )
      })}
    </div>
  )
}

function Review({ t }: { t: PhotosCopy }) {
  return (
    <>
      <p className={styles.navAction}>{t.screens.undo}</p>
      <p className={styles.largeTitle}>{t.screens.revisar}</p>
      <div className={styles.mockStack}>
        <div className={styles.mockCardBack} />
        <div className={styles.mockCard}>
          <PhotoArt art="pastel" className={styles.cardArt} />
          <span className={`${styles.stamp} ${styles.stampKeep} ${styles.stampStatic}`}>
            <Heart fill="currentColor" />
            {t.deck.keep}
          </span>
          <span className={styles.cardFoot}>
            <b>{t.photos.pastel.date}</b>
          </span>
        </div>
      </div>
      <div className={styles.mockDecide}>
        <span className={styles.mockDrop}><X /></span>
        <b>{t.screens.pending}</b>
        <span className={styles.mockKeep}><Heart fill="currentColor" /></span>
      </div>
      <TabBar t={t} active={0} />
    </>
  )
}

function Flagged({ t }: { t: PhotosCopy }) {
  const flagged = ['recibo', 'piso', 'perro', 'coche'] as const
  return (
    <>
      <p className={styles.navAction}>&nbsp;</p>
      <p className={styles.largeTitle}>{t.screens.porBorrar}</p>
      <div className={styles.mockSoftCard}>
        <p className={styles.mockHeadline}>{t.screens.photosCount} · 12.9 MB</p>
        <span className={styles.mockDanger}>
          <Trash2 />
          {t.screens.deleteAll}
        </span>
        <p className={styles.mockNote}>{t.screens.deleteNote}</p>
      </div>
      <div className={styles.mockGrid}>
        {flagged.map((art) => (
          <PhotoArt key={art} art={art} />
        ))}
      </div>
      <TabBar t={t} active={2} badge={4} />
    </>
  )
}

function Freed({ t }: { t: PhotosCopy }) {
  return (
    <>
      <div className={styles.mockDimmed}>
        {demoPhotos.map((p) => (
          <PhotoArt key={p.art} art={p.art} />
        ))}
      </div>
      <div className={styles.mockSheet}>
        <Sparkles className={styles.mockSparkles} />
        <p className={styles.mockBig}>
          {t.screens.freedTitle}
          <br />
          12.9 MB
        </p>
        <p className={styles.mockNote}>{t.screens.freedCount}</p>
        <span className={styles.mockPrimary}>{t.screens.done}</span>
      </div>
    </>
  )
}

function Stats({ t }: { t: PhotosCopy }) {
  return (
    <>
      <p className={styles.navAction}>&nbsp;</p>
      <p className={styles.largeTitle}>{t.screens.stats}</p>
      <div className={styles.mockSoftCard}>
        <p className={styles.mockLabel}>{t.screens.freed}</p>
        <p className={styles.mockBig}>1.8 GB</p>
        <p className={styles.mockNote}>{t.screens.equivalence}</p>
      </div>
      <p className={styles.mockSection}>{t.screens.phone}</p>
      <div className={styles.mockBar}><span /></div>
      <p className={styles.mockSplit}>
        <span>{t.screens.used}</span>
        <b>{t.screens.free}</b>
      </p>
      <div className={styles.mockRows}>
        {t.screens.rows.map(([label, value]) => (
          <p key={label} className={styles.mockSplit}>
            <span>{label}</span>
            <b>{value}</b>
          </p>
        ))}
      </div>
      <TabBar t={t} active={3} />
    </>
  )
}
