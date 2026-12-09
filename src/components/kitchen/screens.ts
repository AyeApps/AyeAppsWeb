import type { KitchenStopId } from '@/data/kitchen'

export type ScreenName = 'receta' | 'inicio' | 'finanzas' | 'catalogo' | 'tu-negocio' | 'sin-internet'

export const screenSrc = (name: ScreenName) => `/kitchen/screens/${name}.webp`

/** Medidas de la captura original; los recortes están dados en estos píxeles. */
export const SHOT = { w: 1320, h: 2868 }

export interface Crop {
  x: number
  y: number
  w: number
  h: number
}

export interface Detail extends Crop {
  /** Distancia a la parada: completo por debajo de `full`, nulo a partir de `none`. */
  full: number
  none: number
  /** En escritorio, hacia qué lado del teléfono se va al levantarse. */
  side: -1 | 1
}

export interface Stop {
  id: KitchenStopId
  screen: ScreenName
  details: Detail[]
}

export const stops: Stop[] = [
  { id: 'recipe', screen: 'receta', details: [{ x: 60, y: 1782, w: 1200, h: 674, full: 0.12, none: 0.38, side: -1 }] },
  {
    id: 'orders',
    screen: 'inicio',
    details: [
      { x: 60, y: 686, w: 1200, h: 666, full: 0.12, none: 0.38, side: -1 },
      // La mantequilla se levanta un poco después y se va hacia el otro lado.
      { x: 60, y: 2219, w: 1200, h: 198, full: 0.07, none: 0.3, side: 1 },
    ],
  },
  { id: 'money', screen: 'finanzas', details: [{ x: 60, y: 824, w: 1200, h: 492, full: 0.12, none: 0.38, side: -1 }] },
  { id: 'catalog', screen: 'catalogo', details: [{ x: 60, y: 2305, w: 1200, h: 225, full: 0.12, none: 0.38, side: -1 }] },
]
