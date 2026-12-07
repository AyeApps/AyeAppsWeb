import { Cake, CakeSlice, Cherry, Coffee, Cookie, Croissant, Donut, Egg, IceCreamCone, Wheat } from 'lucide-react'

const TILE = 240
const SIZE = 28

const items = [
  { Icon: Cookie, x: 18, y: 14, r: -12 },
  { Icon: Croissant, x: 128, y: 30, r: 9 },
  { Icon: Cake, x: 70, y: 74, r: -6 },
  { Icon: Coffee, x: 182, y: 96, r: 14 },
  { Icon: Donut, x: 20, y: 126, r: 7 },
  { Icon: Egg, x: 120, y: 142, r: -14 },
  { Icon: Wheat, x: 204, y: 184, r: 11 },
  { Icon: CakeSlice, x: 62, y: 190, r: -9 },
  { Icon: Cherry, x: 150, y: 212, r: 5 },
  { Icon: IceCreamCone, x: 14, y: 70, r: 15 },
]

export default function FoodPattern() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="food-drift absolute text-[var(--foreground)]"
        style={{ left: -TILE, top: -TILE, width: `calc(100% + ${TILE}px)`, height: `calc(100% + ${TILE}px)`, opacity: 0.07 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="kitchen-food-pattern" width={TILE} height={TILE} patternUnits="userSpaceOnUse">
            {items.map(({ Icon, x, y, r }, i) => (
              <g key={i} transform={`rotate(${r} ${x + SIZE / 2} ${y + SIZE / 2})`}>
                <Icon x={x} y={y} width={SIZE} height={SIZE} fill="none" stroke="currentColor" strokeWidth={1.5} />
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kitchen-food-pattern)" />
      </svg>
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, var(--surface) 0%, var(--surface) 15%, transparent 60%)' }}
      />
    </div>
  )
}
