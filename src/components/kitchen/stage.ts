// El escenario del recorrido: un teléfono fijo que cambia de pantalla según el scroll.
// Todo se escribe directo en el DOM; por cuadro solo cambian transform, opacity y clip-path.
import { SHOT, stops, type Detail } from './screens'

/** El escenario solo existe si hay movimiento permitido y alto suficiente (mismo corte que el CSS). */
export const LIVE_QUERY = '(prefers-reduced-motion: no-preference) and (min-height: 560px)'
const DESKTOP_QUERY = '(min-width: 1024px)'

const NAV = 64
const RESPONSE = 0.28
/** Hueco de la pantalla en proporción al marco. */
const HOLE = { x: 0.05102, y: 0.022, w: 0.89796, h: 0.956 }
const RATIO = 1470 / 3000
const LAST = stops.length

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const smooth = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

interface Pose {
  x: number
  y: number
  h: number
  angle: number
}

export function startStage(root: HTMLElement) {
  const all = <T extends HTMLElement = HTMLElement>(name: string) =>
    Array.from(root.querySelectorAll<T>(`[data-k="${name}"]`))
  const one = (name: string) => all(name)[0]

  const stage = one('stage')
  const field = one('field')
  const tint = one('tint')
  const phone = one('phone')
  const dim = one('dim')
  const screens = all('screen')
  const shades = all('shade')
  const edges = all('edge')
  const shots = all<HTMLImageElement>('shot')
  const lifts = all('lift')
  const shadows = all('lift-shadow')
  const panels = all('panel')
  const heroCopy = one('hero-copy')
  const sheets = all('sheet')

  const desktop = window.matchMedia(DESKTOP_QUERY)
  // Los recortes van en el mismo orden que en el marcado.
  const details: { d: Detail; stop: number }[] = stops.flatMap((s, i) => s.details.map((d) => ({ d, stop: i + 1 })))

  root.dataset.live = 'true'

  let W = 0
  let H = 0
  let base = { w: 0, h: 0 }
  let from: Pose = { x: 0, y: 0, h: 0, angle: 0 }
  let to: Pose = { x: 0, y: 0, h: 0, angle: 0 }
  let tops: number[] = []
  /** Dónde queda la hoja de texto de cada parada cuando su panel está en reposo. */
  let sheetTops: number[] = []
  let boxes: { w: number; h: number; x: number }[] = []

  function measure() {
    W = stage.clientWidth
    H = stage.clientHeight
    const wide = desktop.matches
    const rootTop = root.getBoundingClientRect().top
    const panelRects = panels.map((p) => p.getBoundingClientRect())
    tops = panelRects.map((r) => r.top - rootTop)
    const sheetRects = sheets.map((s) => s.getBoundingClientRect())
    sheetTops = sheetRects.map((r, i) => r.top - panelRects[i + 1].top)
    const copy = heroCopy.getBoundingClientRect()
    const copyBottom = copy.bottom - panelRects[0].top

    if (wide) {
      const heroH = Math.min(H * 0.86, 820, H - NAV - 40)
      const heroX = Math.max(W / 2 + Math.min(W, 1280) * 0.23, copy.right + 32 + (heroH * RATIO) / 2)
      from = { x: heroX, y: NAV + (H - NAV - 12) / 2, h: heroH, angle: 4 }
      const endH = Math.min(H * 0.84, 800, H - NAV - 24)
      to = { x: W / 2 + Math.min(W, 1200) * 0.25, y: NAV + (H - NAV) / 2, h: endH, angle: 0 }
    } else {
      const heroW = Math.min(W * 0.7, 300)
      const heroH = heroW / RATIO
      // Se asoma el 40 % de arriba; si el texto es más alto, el teléfono baja.
      const top = Math.max(H - heroH * 0.4, copyBottom + 20)
      from = { x: W / 2, y: top + heroH / 2, h: heroH, angle: 0 }
      const endH = Math.min(H * 0.62, (W * 0.8) / RATIO)
      to = { x: W / 2, y: NAV + 8 + endH / 2, h: endH, angle: 0 }
    }

    // El teléfono se dibuja al tamaño más grande que va a tener y solo se reduce.
    const h = Math.max(from.h, to.h)
    base = { w: h * RATIO, h }
    phone.style.width = `${base.w}px`
    phone.style.height = `${base.h}px`

    const phoneW = to.h * RATIO
    const textRight = wide ? Math.max(...sheetRects.map((r) => r.right)) : 0
    boxes = details.map(({ d, stop }, i) => {
      let w: number
      let x: number
      if (wide) {
        const minLeft = textRight + 24
        w = Math.min(500, phoneW * 1.4, W - 12 - minLeft)
        x = clamp(to.x + d.side * phoneW * 0.22, minLeft + w / 2, W - 12 - w / 2)
      } else {
        w = Math.min(W - 24, phoneW * 1.38)
        // Si en una parada hay dos recortes, que quepan entre el Navbar y la hoja.
        const mates = details.filter((o) => o.stop === stop)
        const need = mates.reduce((sum, o) => sum + (w * o.d.h) / o.d.w, 0) + (mates.length - 1) * 10
        const room = sheetTops[stop - 1] - NAV - 18
        if (need > room) w *= room / need
        x = W / 2
      }
      const box = { w, h: (w * d.h) / d.w, x }
      lifts[i].style.width = `${box.w}px`
      lifts[i].style.height = `${box.h}px`
      lifts[i].style.setProperty('--r', `${box.w * 0.047}px`)
      return box
    })

    if (wide) sheets.forEach((s) => (s.style.opacity = ''))
  }

  /** Avance continuo de 0 (portada) a 4 (última parada) según dónde están los paneles. */
  function progress() {
    const scrolled = -root.getBoundingClientRect().top
    if (scrolled <= tops[0]) return 0
    for (let i = 0; i < LAST; i++) {
      if (scrolled < tops[i + 1]) return i + (scrolled - tops[i]) / (tops[i + 1] - tops[i])
    }
    return LAST
  }

  let decoded = 0
  function decodeUpTo(index: number) {
    while (decoded <= Math.min(index, shots.length - 1)) {
      const img = shots[decoded++]
      img.loading = 'eager'
      img.decode().catch(() => {})
    }
  }

  function render(p: number, raw: number) {
    const wide = desktop.matches
    const q = smooth(p)
    decodeUpTo(Math.floor(p) + 1)

    // Teléfono.
    const pose = {
      x: lerp(from.x, to.x, q),
      y: lerp(from.y, to.y, q),
      h: lerp(from.h, to.h, q),
      angle: lerp(from.angle, to.angle, q),
    }
    const scale = pose.h / base.h
    phone.style.transform = `translate3d(${pose.x - base.w / 2}px, ${pose.y - base.h / 2}px, 0) rotate(${pose.angle}deg) scale(${scale})`

    // El campo naranja se encoge hasta ser un plato detrás del teléfono.
    const plate = Math.min(to.h * RATIO * 1.45, W, H)
    const inset = [
      lerp(NAV, to.y - plate / 2, q),
      lerp(12, W - to.x - plate / 2, q),
      lerp(12, H - to.y - plate / 2, q),
      lerp(12, to.x - plate / 2, q),
    ]
    field.style.clipPath = `inset(${inset.map((v) => `${v}px`).join(' ')} round ${lerp(32, plate / 2, q)}px)`
    tint.style.opacity = String(q)

    // Pantallas: navegación de iOS entre una parada y la siguiente.
    const entered = screens.map((_, j) => (j === 0 ? 1 : smooth((p - j - 0.25) / 0.5)))
    const offset = entered.map((e, j) => 1 - e - 0.28 * (entered[j + 1] ?? 0))
    screens.forEach((el, j) => {
      const e = entered[j]
      const covered = entered[j + 1] ?? 0
      el.style.transform = `translate3d(${offset[j] * 100}%, 0, 0)`
      el.style.opacity = e > 0 && covered < 1 ? '1' : '0'
      shades[j].style.opacity = String(covered * 0.22)
      edges[j].style.opacity = String(clamp(Math.min(e, 1 - e) * 6))
    })

    // El detalle que se levanta.
    const lifted = details.map(({ d, stop }) => 1 - smooth((Math.abs(p - stop) - d.full) / (d.none - d.full)))
    dim.style.opacity = String(Math.max(...lifted) * 0.34)

    const phoneW = pose.h * RATIO
    const sw = phoneW * HOLE.w
    const sh = pose.h * HOLE.h
    const rad = (pose.angle * Math.PI) / 180
    const placed = details.map(({ d, stop }, i) => {
      const box = boxes[i]
      // Lugar exacto del recorte dentro de la pantalla, medido desde el centro del teléfono.
      const lx = -phoneW / 2 + phoneW * HOLE.x + ((d.x + d.w / 2) / SHOT.w + offset[stop - 1]) * sw
      const ly = -pose.h / 2 + pose.h * HOLE.y + ((d.y + d.h / 2) / SHOT.h) * sh
      const origin = {
        x: pose.x + lx * Math.cos(rad) - ly * Math.sin(rad),
        y: pose.y + lx * Math.sin(rad) + ly * Math.cos(rad),
        w: (d.w / SHOT.w) * sw,
      }
      const endLy = -to.h / 2 + to.h * HOLE.y + ((d.y + d.h / 2) / SHOT.h) * to.h * HOLE.h
      let y = clamp(to.y + endLy, NAV + 8 + box.h / 2, H - 16 - box.h / 2)
      // En el teléfono, nunca debajo de la hoja de texto (que sube con el scroll).
      if (!wide) {
        const sheetTop = sheetTops[stop - 1] + (stop - raw) * (tops[stop] - tops[stop - 1])
        y = Math.max(NAV + 8 + box.h / 2, Math.min(y, sheetTop - 10 - box.h / 2))
      }
      return { origin, x: box.x, y }
    })

    // Dos recortes en la misma parada no se enciman.
    for (let i = 1; i < placed.length; i++) {
      if (details[i].stop !== details[i - 1].stop) continue
      const gap = (boxes[i].h + boxes[i - 1].h) / 2 + 10
      if (placed[i].y - placed[i - 1].y < gap) {
        placed[i - 1].y = Math.max(NAV + 8 + boxes[i - 1].h / 2, placed[i].y - gap)
        placed[i].y = Math.max(placed[i].y, placed[i - 1].y + gap)
      }
    }

    placed.forEach(({ origin, x, y }, i) => {
      const k = lifted[i]
      const box = boxes[i]
      const el = lifts[i]
      el.style.opacity = k > 0.001 ? '1' : '0'
      shadows[i].style.opacity = String(k)
      const cx = lerp(origin.x, x, k)
      const cy = lerp(origin.y, y, k)
      const s = lerp(origin.w, box.w, k) / box.w
      el.style.transform = `translate3d(${cx - box.w / 2}px, ${cy - box.h / 2}px, 0) rotate(${pose.angle * (1 - k)}deg) scale(${s})`
    })

    // El texto de la portada se va antes de salirse del campo naranja.
    heroCopy.style.opacity = String(1 - smooth((raw - 0.12) / 0.3))
    // En el teléfono, la hoja que se va se desvanece para dejar ver el cambio de pantalla.
    if (!wide) {
      sheets.forEach((sheet, i) => {
        const gone = i + 1 < LAST ? smooth((raw - (i + 1) - 0.12) / 0.2) : 0
        sheet.style.opacity = String(1 - gone)
      })
    }
  }

  // Resorte críticamente amortiguado; siempre parte del valor que está en pantalla.
  let value = 0
  let velocity = 0
  let frame = 0
  let last = 0

  function tick(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.064) : 1 / 60
    last = now
    const target = progress()
    const w = (2 * Math.PI) / RESPONSE
    const x = value - target
    const temp = (velocity + w * x) * dt
    const decay = Math.exp(-w * dt)
    velocity = (velocity - w * temp) * decay
    value = target + (x + temp) * decay
    const settled = Math.abs(value - target) < 0.0005 && Math.abs(velocity) < 0.005
    if (settled) {
      value = target
      velocity = 0
    }
    render(value, target)
    frame = settled ? 0 : requestAnimationFrame(tick)
    if (settled) last = 0
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }
  /** Coloca todo donde va, sin animar. */
  const snap = () => {
    value = progress()
    velocity = 0
    render(value, value)
  }
  const remeasure = () => {
    measure()
    snap()
  }

  remeasure()

  let alive = true
  const resize = new ResizeObserver(remeasure)
  resize.observe(root)
  resize.observe(stage)
  window.addEventListener('scroll', wake, { passive: true })
  window.addEventListener('resize', remeasure)
  window.addEventListener('load', remeasure)
  window.addEventListener('pageshow', remeasure)
  document.fonts.ready.then(() => alive && remeasure())

  return () => {
    alive = false
    cancelAnimationFrame(frame)
    resize.disconnect()
    window.removeEventListener('scroll', wake)
    window.removeEventListener('resize', remeasure)
    window.removeEventListener('load', remeasure)
    window.removeEventListener('pageshow', remeasure)
    delete root.dataset.live
    // Lo que también se ve en la versión estática vuelve a su estado normal.
    heroCopy.style.opacity = ''
    sheets.forEach((s) => (s.style.opacity = ''))
  }
}
