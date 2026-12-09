'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import type { KitchenCopy } from '@/data/kitchen'
import styles from './kitchen.module.css'

// Harina a $32.90 el kilo, 125 g por taza.
const options = [
  { cups: '½', grams: '63', cost: '$2.06', plural: false },
  { cups: '1', grams: '125', cost: '$4.11', plural: false },
  { cups: '2', grams: '250', cost: '$8.23', plural: true },
  { cups: '3', grams: '375', cost: '$12.34', plural: true },
]

export default function CupsDemo({ t }: { t: KitchenCopy['cups'] }) {
  const [selected, setSelected] = useState(2)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const o = options[selected]
  const unit = o.plural ? t.many : t.one

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    let next: number
    if (step) next = (selected + step + options.length) % options.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = options.length - 1
    else return
    e.preventDefault()
    setSelected(next)
    buttons.current[next]?.focus()
  }

  return (
    <section className={styles.cups} aria-labelledby="kitchen-cups">
      <div className={styles.wrap}>
        <h2 id="kitchen-cups" className={styles.h2}>{t.title}</h2>
        <p className={styles.lead}>{t.text}</p>

        <div className={styles.segmented} role="radiogroup" aria-label={t.control} onKeyDown={onKeyDown}>
          {/* El indicador se desliza hasta la opción elegida. */}
          <span className={styles.thumb} style={{ transform: `translateX(${selected * 100}%)` }} aria-hidden="true" />
          {options.map((option, i) => (
            <button
              key={option.cups}
              ref={(el) => {
                buttons.current[i] = el
              }}
              type="button"
              role="radio"
              aria-checked={i === selected}
              aria-label={`${option.cups} ${option.plural ? t.many : t.one}`}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => setSelected(i)}
            >
              {option.cups}
            </button>
          ))}
        </div>

        <div className={styles.sum} aria-hidden="true">
          <p className={styles.sumCups}>
            <span key={o.cups} className={styles.swap}>{o.cups} {unit}</span>
          </p>
          <p className={styles.sumLine}>
            <span className={styles.sumWord}>{t.grams}</span>
            <b key={o.grams} className={styles.swap}>{o.grams} g</b>
          </p>
          <p className={`${styles.sumLine} ${styles.sumCost}`}>
            <span className={styles.sumWord}>{t.cost}</span>
            <b key={o.cost} className={styles.swap}>{o.cost}</b>
          </p>
        </div>
        <p className="sr-only" role="status">
          {`${o.cups} ${unit} ${t.grams} ${o.grams} g, ${t.cost} ${o.cost}.`}
        </p>

        <p className={styles.example}>{t.example}</p>
        <p className={styles.nested}>{t.nested}</p>
      </div>
    </section>
  )
}
