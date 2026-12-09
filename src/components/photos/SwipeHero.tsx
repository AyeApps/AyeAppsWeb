'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Check, Heart, RotateCcw, Undo2, X } from 'lucide-react'
import { demoPhotos, type PhotosCopy } from '@/data/photos'
import { TabBar } from './AppScreen'
import PhoneFrame from './PhoneFrame'
import PhotoArt from './PhotoArt'
import StoreButton from './StoreButton'
import { useSwipeDeck, type Dir } from './useSwipeDeck'
import styles from './photos.module.css'

const total = demoPhotos.length

export default function SwipeHero({ t, lang }: { t: PhotosCopy; lang: 'es' | 'en' }) {
  const d = t.deck
  const [message, setMessage] = useState('')
  const section = useRef<HTMLElement>(null)

  const { history, cards, stage, react, handlers, decide, undo, restart } = useSwipeDeck(total, {
    onDecide: (i, dir, left) => {
      const name = t.photos[demoPhotos[i].art].name
      const what = dir === 1 ? d.announceKeep : d.announceDrop
      setMessage(`${name}: ${what}. ${left ? `${d.announceLeft}: ${left}.` : d.announceEnd}`)
    },
    onUndo: (i) => setMessage(`${d.announceUndo} ${t.photos[demoPhotos[i].art].name}.`),
    onRestart: () => setMessage(d.announceRestart),
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const target = e.target as HTMLElement
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return
      // Solo mientras la demostración está a la vista.
      const box = section.current?.getBoundingClientRect()
      if (!box || box.bottom < window.innerHeight * 0.45) return
      e.preventDefault()
      decide(e.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [decide])

  const index = history.length
  const done = index >= total
  const kept = demoPhotos.slice(0, index).filter((_, i) => history[i] === 1)
  const dropped = demoPhotos.slice(0, index).filter((_, i) => history[i] === -1)
  const freed = dropped.reduce((sum, p) => sum + p.mb, 0)
  const freedText = `${new Intl.NumberFormat(lang === 'es' ? 'es-MX' : 'en-US', { maximumFractionDigits: 1 }).format(freed)} MB`

  const bin = (dir: Dir) => {
    const list = dir === 1 ? kept : dropped
    const label = dir === 1 ? d.keep : d.drop
    return (
      <div ref={react} className={`${styles.bin} ${dir === 1 ? styles.binKeep : styles.binDrop}`}>
        <div className={styles.pile} aria-hidden="true">
          {list.slice(-3).map((p) => (
            <span key={p.art} className={styles.pileItem}>
              <PhotoArt art={p.art} />
            </span>
          ))}
        </div>
        <button type="button" className={styles.decide} onClick={() => decide(dir)} aria-disabled={done} aria-label={label}>
          {dir === 1 ? <Heart fill="currentColor" aria-hidden="true" /> : <X strokeWidth={3.5} aria-hidden="true" />}
        </button>
        <p className={styles.binLabel}>
          <span>{dir === 1 ? d.keepList : d.drop}</span>
          <b key={list.length} className={styles.binCount}>{list.length}</b>
        </p>
      </div>
    )
  }

  return (
    <section ref={section} className={styles.hero} aria-labelledby="photos-hero">
      <div ref={react} className={styles.washes} aria-hidden="true">
        <span className={styles.washDrop} />
        <span className={styles.washKeep} />
      </div>

      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <h1 id="photos-hero" ref={react} className={styles.heroTitle}>
            <span>{t.hero.title[0]}</span> <em>{t.hero.title[1]}</em>
          </h1>
          <p className={styles.heroSub}>{t.hero.sub}</p>
        </div>

        {/* En el teléfono va después de la demostración: primero se prueba. */}
        <div className={styles.heroMore}>
          <div className={styles.heroActions}>
            <StoreButton t={t} />
            <a href="#como" className={styles.textLink}>
              {t.hero.how}
              <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <p className={styles.heroPrice}>{t.hero.price}</p>
        </div>

        <div className={styles.table} role="group" aria-label={d.label}>
          {bin(-1)}

          <PhoneFrame className={styles.heroPhone}>
            <div className={styles.live}>
              <p className={styles.navAction} aria-hidden="true">&nbsp;</p>
              <p className={styles.largeTitle} aria-hidden="true">{d.screenTitle}</p>
              <div ref={stage} className={styles.stage}>
                <div className={styles.end} inert={!done}>
                  <span className={styles.endMark}>
                    <Check strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  <p className={styles.endTitle}>{d.endTitle}</p>
                  <p className={styles.endText}>{!dropped.length ? d.endAllKept : !kept.length ? d.endNoneKept : d.endMixed}</p>
                  <button type="button" className={styles.restart} onClick={restart}>
                    <RotateCcw aria-hidden="true" />
                    {d.restart}
                  </button>
                </div>
                {demoPhotos.map((p, i) => {
                  const text = t.photos[p.art]
                  return (
                    <div
                      key={p.art}
                      ref={(el) => {
                        cards.current[i] = el
                      }}
                      className={styles.card}
                      style={{
                        zIndex: total - i,
                        // Posición inicial antes de que arranque la animación.
                        transform: `translate3d(0, ${Math.min(i, 3) * 5}%, 0) scale(${1 - Math.min(i, 3) * 0.06})`,
                        opacity: i < 3 ? 1 : 0,
                      }}
                      aria-hidden={i !== index}
                      {...handlers(i)}
                    >
                      <PhotoArt art={p.art} className={styles.cardArt} label={text.alt} />
                      <span className={`${styles.stamp} ${styles.stampKeep}`} aria-hidden="true">
                        <Heart fill="currentColor" />
                        {d.keep}
                      </span>
                      <span className={`${styles.stamp} ${styles.stampDrop}`} aria-hidden="true">
                        <X strokeWidth={3.5} />
                        {d.drop}
                      </span>
                      <span className={styles.cardFoot}>
                        <b>{text.date}</b>
                        <span>{text.name}</span>
                      </span>
                    </div>
                  )
                })}
              </div>
              <p className={styles.pending} aria-hidden="true">
                {d.pending}: {total - index}
              </p>
              <div aria-hidden="true">
                <TabBar t={t} active={0} badge={dropped.length} />
              </div>
            </div>
          </PhoneFrame>

          {bin(1)}

          <button type="button" className={styles.undo} onClick={undo} aria-disabled={!index}>
            <Undo2 aria-hidden="true" />
            {d.undo}
          </button>

          <div className={styles.tally}>
            <p>
              {d.freed} <b>{freedText}</b>
            </p>
            <p className={styles.tallyNote}>
              {d.hint} <span className={styles.keysHint}>{d.hintKeys}</span> {d.example}
            </p>
          </div>
        </div>
      </div>

      <p className="sr-only" role="status">
        {message}
      </p>
    </section>
  )
}
