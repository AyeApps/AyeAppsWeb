'use client'

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'

/** 1 = se queda (derecha), -1 = por borrar (izquierda). */
export type Dir = 1 | -1

type Mode = 'rest' | 'drag' | 'spring' | 'fly' | 'gone' | 'fadeOut' | 'fadeIn'

interface Body {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  /** Amortiguación (1 = sin rebote) y respuesta en segundos del resorte. */
  zeta: number
  response: number
  mode: Mode
  /** Profundidad animada en la pila: 0 arriba, 1 y 2 detrás. */
  lift: number
  liftV: number
  opacity: number
  /** Punto de agarre respecto al centro: la tarjeta gira alrededor del dedo. */
  gx: number
  gy: number
  tilt: 1 | -1
  delay: number
}

interface Drag {
  index: number
  pointerId: number
  touch: boolean
  startX: number
  startY: number
  baseX: number
  baseY: number
  locked: boolean
  previous: Mode
  samples: { t: number; x: number; y: number }[]
}

const newBody = (depth: number): Body => ({
  x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, zeta: 1, response: 0.4, mode: 'rest',
  lift: depth, liftV: 0, opacity: 1, gx: 0, gy: 0, tilt: 1, delay: 0,
})

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/** Resorte con los dos parámetros de Apple: amortiguación y respuesta. */
function spring(pos: number, vel: number, target: number, zeta: number, response: number, dt: number) {
  const w = (2 * Math.PI) / response
  const v = vel + (-w * w * (pos - target) - 2 * zeta * w * vel) * dt
  return [pos + v * dt, v] as const
}

/** Dónde terminaría el gesto si siguiera con su inercia (decaimiento exponencial). */
const project = (velocity: number, rate = 0.995) => ((velocity / 1000) * rate) / (1 - rate)

export interface DeckEvents {
  onDecide: (index: number, dir: Dir, left: number) => void
  onUndo: (index: number) => void
  onRestart: () => void
}

export function useSwipeDeck(count: number, events: DeckEvents) {
  const [history, setHistory] = useState<Dir[]>([])
  const historyRef = useRef<Dir[]>([])
  const bodies = useRef<Body[]>(Array.from({ length: count }, (_, i) => newBody(i)))
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const stage = useRef<HTMLDivElement>(null)
  /** Todo lo que se tiñe o crece según hacia dónde va el gesto lee --pull-keep y --pull-drop de aquí. */
  const reactors = useRef(new Set<HTMLElement>())
  const drag = useRef<Drag | null>(null)
  const size = useRef({ w: 280, h: 440 })
  const frame = useRef(0)
  const last = useRef(0)
  const flash = useRef(0)
  const reduced = useRef(false)
  const touched = useRef(false)
  const teaseTimers = useRef<number[]>([])
  const eventsRef = useRef(events)
  const tickRef = useRef<(now: number) => void>(() => {})

  useEffect(() => {
    eventsRef.current = events
  })

  const react = useCallback((el: HTMLElement | null) => {
    if (el) reactors.current.add(el)
  }, [])

  const threshold = () => size.current.w * 0.36

  const paint = useCallback(() => {
    const { w, h } = size.current
    const len = historyRef.current.length
    bodies.current.forEach((b, i) => {
      const el = cards.current[i]
      if (!el) return
      const angle = reduced.current ? 0 : clamp((b.x / w) * 15, -13, 13) * b.tilt
      const rad = (angle * Math.PI) / 180
      // Compensación para girar alrededor del punto de agarre.
      const cx = b.gx - (b.gx * Math.cos(rad) - b.gy * Math.sin(rad))
      const cy = b.gy - (b.gx * Math.sin(rad) + b.gy * Math.cos(rad))
      const lift = Math.max(0, b.lift)
      el.style.transform = `translate3d(${b.x + cx}px, ${b.y + cy + lift * h * 0.05}px, 0) rotate(${angle}deg) scale(${1 - lift * 0.06})`
      el.style.opacity = String(b.mode === 'gone' ? 0 : b.opacity * clamp(3 - lift, 0, 1))
      el.style.pointerEvents = b.mode === 'gone' || i > len ? 'none' : 'auto'
      const p = clamp((Math.abs(b.x) - 10) / (threshold() - 10), 0, 1)
      el.style.setProperty('--stamp-keep', String(b.x > 0 ? p : 0))
      el.style.setProperty('--stamp-drop', String(b.x < 0 ? p : 0))
      el.dataset.armed = Math.abs(b.x) >= threshold() ? 'true' : 'false'
    })

    const lead = bodies.current[drag.current?.index ?? len]
    const pull = clamp((lead ? lead.x / threshold() : 0) + flash.current, -1, 1)
    reactors.current.forEach((el) => {
      el.style.setProperty('--pull-keep', Math.max(0, pull).toFixed(3))
      el.style.setProperty('--pull-drop', Math.max(0, -pull).toFixed(3))
    })
  }, [])

  const wake = useCallback(() => {
    if (frame.current) return
    last.current = performance.now()
    frame.current = requestAnimationFrame((now) => tickRef.current(now))
  }, [])

  useEffect(() => {
    tickRef.current = (now: number) => {
      const elapsed = Math.min(0.05, Math.max(0, (now - last.current) / 1000))
      last.current = now
      const { w } = size.current
      const len = historyRef.current.length
      const steps = Math.max(1, Math.ceil(elapsed / (1 / 120)))
      const dt = elapsed / steps
      const lead = bodies.current[len]
      const progress = lead ? clamp(Math.abs(lead.x) / threshold(), 0, 1) : 0
      let busy = false

      bodies.current.forEach((b, i) => {
        const depth = i - len
        const liftTarget = depth <= 0 ? 0 : Math.max(0, depth - (depth <= 2 ? progress : 0))

        if (reduced.current) {
          b.lift = liftTarget
          b.liftV = 0
        } else {
          for (let s = 0; s < steps; s++) [b.lift, b.liftV] = spring(b.lift, b.liftV, liftTarget, 1, 0.28, dt)
          if (Math.abs(b.lift - liftTarget) > 0.002 || Math.abs(b.liftV) > 0.01) busy = true
          else b.lift = liftTarget
        }

        if (b.delay > 0) {
          b.delay -= elapsed
          busy = true
          return
        }

        if (b.mode === 'spring' || b.mode === 'fly') {
          for (let s = 0; s < steps; s++) {
            ;[b.x, b.vx] = spring(b.x, b.vx, b.tx, b.zeta, b.response, dt)
            ;[b.y, b.vy] = spring(b.y, b.vy, b.ty, b.zeta, b.response, dt)
          }
          if (b.mode === 'fly' && Math.abs(b.x) > w * 1.35) {
            b.mode = 'gone'
          } else if (Math.abs(b.x - b.tx) < 0.4 && Math.abs(b.y - b.ty) < 0.4 && Math.abs(b.vx) < 8 && Math.abs(b.vy) < 8) {
            b.x = b.tx
            b.y = b.ty
            b.vx = b.vy = 0
            b.mode = 'rest'
          } else {
            busy = true
          }
        } else if (b.mode === 'fadeOut') {
          b.opacity = Math.max(0, b.opacity - elapsed / 0.22)
          if (b.opacity === 0) {
            b.mode = 'gone'
            b.x = b.y = 0
          } else busy = true
        } else if (b.mode === 'fadeIn') {
          b.opacity = Math.min(1, b.opacity + elapsed / 0.22)
          if (b.opacity === 1) b.mode = 'rest'
          else busy = true
        }
      })

      flash.current *= Math.exp(-elapsed * 5)
      if (Math.abs(flash.current) > 0.01) busy = true
      else flash.current = 0

      paint()
      frame.current = busy ? requestAnimationFrame((t) => tickRef.current(t)) : 0
    }
  }, [paint])

  const stopTease = useCallback(() => {
    touched.current = true
    teaseTimers.current.forEach(window.clearTimeout)
    teaseTimers.current = []
    // Si el amago iba a medias, la tarjeta vuelve a su lugar.
    if (!historyRef.current.length) bodies.current[0].tx = 0
  }, [])

  const write = useCallback((next: Dir[]) => {
    historyRef.current = next
    setHistory(next)
  }, [])

  const commit = useCallback(
    (index: number, dir: Dir) => {
      const b = bodies.current[index]
      write([...historyRef.current, dir])
      b.delay = 0
      if (reduced.current) {
        b.mode = 'fadeOut'
      } else {
        b.mode = 'fly'
        b.tx = dir * size.current.w * 1.9
        b.ty = b.y + b.vy * 0.12
        b.zeta = 1
        b.response = 0.5
        flash.current = dir
      }
      eventsRef.current.onDecide(index, dir, count - index - 1)
      wake()
    },
    [count, wake, write],
  )

  const decide = useCallback(
    (dir: Dir) => {
      stopTease()
      const index = historyRef.current.length
      if (index >= count || drag.current) return
      const b = bodies.current[index]
      // Un botón o una tecla lanzan la tarjeta con un empujón propio.
      b.vx = dir * 750
      b.vy = -40
      b.gx = b.gy = 0
      b.tilt = 1
      commit(index, dir)
    },
    [commit, count, stopTease],
  )

  const undo = useCallback(() => {
    stopTease()
    const len = historyRef.current.length
    if (!len || drag.current) return
    const index = len - 1
    const side = historyRef.current[index]
    const b = bodies.current[index]
    write(historyRef.current.slice(0, -1))
    flash.current = 0
    b.delay = 0
    b.tx = b.ty = 0
    if (reduced.current) {
      b.x = b.y = 0
      b.opacity = 0
      b.mode = 'fadeIn'
    } else {
      // Regresa por donde se fue; si aún iba volando, desde donde está.
      if (b.mode === 'gone') {
        b.x = side * size.current.w * 1.35
        b.y = 0
        b.vx = b.vy = 0
        b.gx = b.gy = 0
        b.tilt = 1
      }
      b.opacity = 1
      b.zeta = 0.8
      b.response = 0.45
      b.mode = 'spring'
    }
    b.lift = 0
    eventsRef.current.onUndo(index)
    wake()
  }, [stopTease, wake, write])

  const restart = useCallback(() => {
    stopTease()
    const sides = historyRef.current
    write([])
    flash.current = 0
    bodies.current.forEach((b, i) => {
      Object.assign(b, newBody(i))
      if (reduced.current) {
        b.opacity = 0
        b.mode = 'fadeIn'
      } else {
        b.x = (sides[i] ?? 1) * size.current.w * 1.35
        b.lift = 0
        b.mode = 'spring'
        b.zeta = 0.82
        b.response = 0.5
        b.delay = (count - 1 - i) * 0.07
      }
    })
    eventsRef.current.onRestart()
    wake()
  }, [count, stopTease, wake, write])

  const release = useCallback(
    (cancelled: boolean) => {
      const d = drag.current
      if (!d) return
      drag.current = null
      const b = bodies.current[d.index]

      if (!d.locked) {
        // Fue un toque: la tarjeta sigue con lo que estaba haciendo.
        b.mode = d.previous === 'rest' || d.previous === 'drag' ? 'spring' : d.previous
        wake()
        return
      }

      const now = performance.now()
      const recent = d.samples.filter((s) => now - s.t < 100)
      const first = recent[0]
      const end = recent[recent.length - 1]
      const span = first && end ? (end.t - first.t) / 1000 : 0
      b.vx = !cancelled && span > 0.008 ? clamp((end.x - first.x) / span, -4000, 4000) : 0
      b.vy = !cancelled && span > 0.008 ? clamp((end.y - first.y) / span, -4000, 4000) : 0

      const landing = b.x + project(b.vx)
      if (!cancelled && Math.abs(landing) > threshold()) {
        commit(d.index, landing > 0 ? 1 : -1)
        return
      }
      b.tx = b.ty = 0
      if (reduced.current) {
        b.x = b.y = 0
        b.mode = 'rest'
      } else {
        b.mode = 'spring'
        b.zeta = 0.72
        b.response = 0.38
      }
      wake()
    },
    [commit, wake],
  )

  const handlers = useCallback(
    (index: number) => ({
      onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
        if (drag.current || e.button !== 0) return
        const len = historyRef.current.length
        // Se puede agarrar la de arriba, o la última que salió mientras sigue en el aire.
        if (index !== len && index !== len - 1) return
        const b = bodies.current[index]
        if (b.mode === 'gone' || b.mode === 'fadeOut') return
        stopTease()
        const box = stage.current?.getBoundingClientRect()
        if (box && Math.abs(b.x) < 8) {
          b.gx = e.clientX - (box.left + box.width / 2) - b.x
          b.gy = e.clientY - (box.top + box.height / 2) - b.y
          b.tilt = b.gy > box.height * 0.12 ? -1 : 1
        }
        drag.current = {
          index,
          pointerId: e.pointerId,
          touch: e.pointerType === 'touch',
          startX: e.clientX,
          startY: e.clientY,
          baseX: b.x,
          baseY: b.y,
          locked: false,
          previous: b.mode,
          samples: [{ t: performance.now(), x: b.x, y: b.y }],
        }
        // La atrapa en el acto, esté donde esté.
        b.mode = 'drag'
        b.delay = 0
        flash.current = 0
        e.currentTarget.setPointerCapture(e.pointerId)
        wake()
      },
      onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
        const d = drag.current
        if (!d || d.pointerId !== e.pointerId) return
        let dx = e.clientX - d.startX
        const dy = e.clientY - d.startY
        const b = bodies.current[d.index]
        if (!d.locked) {
          if (d.touch) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
            // Gesto vertical: es de la página.
            if (Math.abs(dy) > Math.abs(dx)) return release(true)
            d.startX += Math.sign(dx) * 6
            dx = e.clientX - d.startX
          } else if (Math.hypot(dx, dy) < 3) return
          d.locked = true
          if (d.index === historyRef.current.length - 1) {
            // La atrapó en pleno vuelo: la decisión se cancela.
            write(historyRef.current.slice(0, -1))
            eventsRef.current.onUndo(d.index)
          }
        }
        b.x = d.baseX + dx
        b.y = d.baseY + dy * (d.touch ? 0.25 : 0.7)
        const now = performance.now()
        d.samples.push({ t: now, x: b.x, y: b.y })
        if (d.samples.length > 8) d.samples.shift()
        wake()
      },
      onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
        if (drag.current?.pointerId === e.pointerId) release(false)
      },
      onPointerCancel(e: ReactPointerEvent<HTMLDivElement>) {
        if (drag.current?.pointerId === e.pointerId) release(true)
      },
      onLostPointerCapture(e: ReactPointerEvent<HTMLDivElement>) {
        if (drag.current?.pointerId === e.pointerId) release(true)
      },
    }),
    [release, stopTease, wake, write],
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      reduced.current = query.matches
      if (query.matches) stopTease()
      wake()
    }
    reduced.current = query.matches
    query.addEventListener('change', sync)

    const el = stage.current
    const observer = new ResizeObserver(() => {
      if (el) size.current = { w: el.offsetWidth, h: el.offsetHeight }
      paint()
    })
    if (el) observer.observe(el)

    // Amago: sin interacción, la primera tarjeta se asoma a un lado para enseñar el gesto.
    let side: Dir = 1
    const later = (fn: () => void, ms: number) => teaseTimers.current.push(window.setTimeout(fn, ms))
    const tease = () => {
      if (touched.current || reduced.current || historyRef.current.length) return
      const b = bodies.current[0]
      if (!document.hidden && window.scrollY < window.innerHeight * 0.6) {
        Object.assign(b, { mode: 'spring', tx: side * size.current.w * 0.27, zeta: 1, response: 0.55, tilt: 1, gx: 0, gy: 0 })
        wake()
        later(() => {
          Object.assign(b, { mode: 'spring', tx: 0, zeta: 0.62, response: 0.5 })
          wake()
        }, 620)
        side = side === 1 ? -1 : 1
      }
      later(tease, 4600)
    }
    if (!query.matches && !touched.current) later(tease, 2600)

    const timers = teaseTimers
    return () => {
      query.removeEventListener('change', sync)
      observer.disconnect()
      timers.current.forEach(window.clearTimeout)
      timers.current = []
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
  }, [paint, stopTease, wake])

  // Después de cada render, vuelve a pintar (qué tarjeta recibe el puntero cambió).
  useEffect(() => {
    wake()
  }, [history, wake])

  return { history, cards, stage, react, handlers, decide, undo, restart }
}
