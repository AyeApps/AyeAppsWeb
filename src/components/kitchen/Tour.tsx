'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowDown, Check } from 'lucide-react'
import type { KitchenCopy } from '@/data/kitchen'
import DownloadButton from './DownloadButton'
import Phone, { PhoneShell, ScreenCrop } from './Phone'
import { screenSrc, stops } from './screens'
import { LIVE_QUERY, startStage } from './stage'
import styles from './kitchen.module.css'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Portada y recorrido. Sin JavaScript o con reducir movimiento, cada panel muestra su figura fija. */
export default function Tour({ t, lang }: { t: KitchenCopy; lang: 'es' | 'en' }) {
  const root = useRef<HTMLDivElement>(null)

  useIsoLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const query = window.matchMedia(LIVE_QUERY)
    let stop: (() => void) | undefined
    const apply = () => {
      stop?.()
      stop = query.matches ? startStage(el) : undefined
    }
    apply()
    // El escenario cambia el alto de la página: si se llegó con un ancla (p. ej. #soporte), se respeta.
    const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    if (stop && window.location.hash && entry?.type === 'navigate') {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
    query.addEventListener('change', apply)
    return () => {
      query.removeEventListener('change', apply)
      stop?.()
    }
  }, [])

  return (
    <div ref={root} className={styles.tour}>
      <div className={styles.stage} data-k="stage" aria-hidden="true">
        <div className={styles.field} data-k="field">
          <div className={styles.fieldTint} data-k="tint" />
        </div>
        <div className={`${styles.phone} ${styles.stagePhone}`} data-k="phone">
          <PhoneShell>
            {stops.map((s, i) => (
              <div key={s.id} className={styles.screenLayer} data-k="screen" style={{ opacity: i ? 0 : 1 }}>
                <span className={styles.screenEdge} data-k="edge" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screenSrc(s.screen)}
                  alt=""
                  width={990}
                  height={2151}
                  loading={i ? 'lazy' : 'eager'}
                  fetchPriority={i ? undefined : 'high'}
                  decoding="async"
                  draggable={false}
                  className={styles.shot}
                  data-k="shot"
                />
                <span className={styles.screenShade} data-k="shade" />
              </div>
            ))}
            <span className={styles.screenDim} data-k="dim" />
          </PhoneShell>
        </div>
        {stops.flatMap((s) =>
          s.details.map((d) => (
            <div key={`${s.id}-${d.y}`} className={styles.lift} data-k="lift">
              <span className={styles.liftShadow} data-k="lift-shadow" />
              <ScreenCrop screen={s.screen} crop={d} />
            </div>
          )),
        )}
      </div>

      <div className={styles.panels}>
        <section className={`${styles.panel} ${styles.heroPanel}`} data-k="panel" aria-labelledby="kitchen-hero">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy} data-k="hero-copy">
              <h1 id="kitchen-hero" className={styles.heroTitle}>
                {t.hero.title}
              </h1>
              <p className={styles.heroSub}>{t.hero.sub}</p>
              <div className={styles.heroBadge}>
                <DownloadButton lang={lang} label={t.hero.ctaDownload} forceBlack />
              </div>
              <p className={styles.heroPrice}>{t.hero.price}</p>
              <a href="#funciones" className={styles.tourLink}>
                {t.hero.tourLink}
                <ArrowDown aria-hidden="true" />
              </a>
            </div>
            <div className={styles.heroFigure} aria-hidden="true">
              <Phone screen="receta" alt="" priority />
            </div>
          </div>
        </section>

        {stops.map((s, i) => {
          const copy = t.stops[s.id]
          return (
            <section
              key={s.id}
              id={i === 0 ? 'funciones' : undefined}
              className={`${styles.panel} ${styles.stopPanel}`}
              data-k="panel"
              aria-labelledby={`kitchen-${s.id}`}
            >
              <div className={styles.stopInner}>
                <div className={styles.stopText} data-k="sheet">
                  <h2 id={`kitchen-${s.id}`}>{copy.title}</h2>
                  <p>{copy.text}</p>
                  <ul>
                    {copy.points.map((point) => (
                      <li key={point}>
                        <Check strokeWidth={3.5} aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {i === stops.length - 1 && <p className={styles.note}>{t.note}</p>}
                </div>
                <div className={styles.figure}>
                  <Phone screen={s.screen} alt={copy.alt} />
                  <div className={styles.figureDetails} aria-hidden="true">
                    {s.details.map((d) => (
                      <div key={d.y} className={styles.figureDetail}>
                        <ScreenCrop screen={s.screen} crop={d} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
