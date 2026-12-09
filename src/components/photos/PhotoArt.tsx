import { useId } from 'react'
import type { ArtKey } from '@/data/photos'

/**
 * Las "fotos" de ejemplo: ilustraciones propias, planas y con color, de cosas que todos
 * tienen en el carrete. Lienzo 300 x 440; lo importante queda arriba del pie de la tarjeta.
 */
export default function PhotoArt({ art, className, label }: { art: ArtKey; className?: string; label?: string }) {
  // Cada copia necesita sus propios ids de degradado.
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <svg
      viewBox="0 0 300 440"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {art === 'atardecer' && <Sunset id={id} />}
      {art === 'perro' && <Dog id={id} />}
      {art === 'recibo' && <Receipt />}
      {art === 'piso' && <Floor id={id} />}
      {art === 'pastel' && <Cake id={id} />}
      {art === 'coche' && <Parking id={id} />}
    </svg>
  )
}

function Sunset({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2E1B5B" />
          <stop offset="0.38" stopColor="#A2367A" />
          <stop offset="0.7" stopColor="#F4645A" />
          <stop offset="1" stopColor="#FFC155" />
        </linearGradient>
        <linearGradient id={`${id}sun`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset="1" stopColor="#FF9A1F" />
        </linearGradient>
        <linearGradient id={`${id}sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B8426A" />
          <stop offset="1" stopColor="#24123F" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d="M0 0h300v196H0zM0 202h300v18H0zM0 228h300v16H0zM0 253h300v12H0z" />
        </clipPath>
      </defs>
      <rect width="300" height="276" fill={`url(#${id}sky)`} />
      <circle cx="172" cy="214" r="74" fill={`url(#${id}sun)`} clipPath={`url(#${id}clip)`} />
      <g fill="#FFD9A8" opacity="0.55">
        <rect x="28" y="92" width="92" height="7" rx="3.5" />
        <rect x="52" y="105" width="110" height="7" rx="3.5" />
        <rect x="190" y="62" width="80" height="6" rx="3" />
      </g>
      <rect y="270" width="300" height="170" fill={`url(#${id}sea)`} />
      <g fill="#FFC155">
        <rect x="112" y="280" width="122" height="6" rx="3" />
        <rect x="134" y="297" width="84" height="6" rx="3" opacity="0.85" />
        <rect x="120" y="316" width="52" height="5" rx="2.5" opacity="0.65" />
        <rect x="186" y="316" width="40" height="5" rx="2.5" opacity="0.65" />
        <rect x="150" y="338" width="58" height="5" rx="2.5" opacity="0.45" />
        <rect x="128" y="362" width="38" height="4" rx="2" opacity="0.3" />
      </g>
      <path d="M232 270l22-36v36zM228 274h36l-7 8h-22z" fill="#2A1242" />
      <g fill="#1B0B2E">
        <path d="M-10 440c20-30 78-52 142-30 22 8 34 18 40 30z" />
        <path d="M44 410C58 330 56 252 40 190l10-3c22 64 28 142 14 226z" />
        <path d="M45 190c-20-26-52-30-72-14 28-2 48 6 68 22z" />
        <path d="M45 188c-8-34-34-52-62-50 26 12 40 30 54 56z" />
        <path d="M44 188c8-34 34-52 66-46-28 8-46 26-58 52z" />
        <path d="M46 190c22-22 54-22 74 0-28-8-48-2-70 10z" />
        <path d="M45 190c18-2 40 14 44 44-14-22-28-32-48-36z" />
      </g>
    </>
  )
}

function Dog({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FD6E8" />
          <stop offset="1" stopColor="#C9F0DF" />
        </linearGradient>
      </defs>
      <rect width="300" height="440" fill={`url(#${id}bg)`} />
      <circle cx="46" cy="66" r="26" fill="#FFF2B8" />
      <path d="M0 292c60-34 120-30 170-6 44-22 90-20 130 0v154H0z" fill="#63B95C" />
      <path d="M0 340c80-24 190-20 300 6v94H0z" fill="#4BA24C" />
      {/* cuerpo */}
      <path d="M72 440c0-98 30-146 82-146s86 48 86 146z" fill="#D9822F" />
      <path d="M118 440c0-70 12-112 36-112s40 42 40 112z" fill="#FFF3E2" />
      <g transform="rotate(-9 152 200)">
        {/* orejas */}
        <path d="M92 150C54 78 56 56 68 52c18-4 56 28 70 62z" fill="#C46D1E" />
        <path d="M212 150c38-72 36-94 24-98-18-4-56 28-70 62z" fill="#C46D1E" />
        <path d="M95 128C74 90 72 74 78 72c10 0 34 20 44 42zM209 128c21-38 23-54 17-56-10 0-34 20-44 42z" fill="#F7B7A3" />
        <ellipse cx="152" cy="196" rx="82" ry="88" fill="#E8943A" />
        <path d="M152 108c10 36 12 60 12 72 28 8 52 32 52 58-14 30-38 46-64 46s-50-16-64-46c0-26 24-50 52-58 0-12 2-36 12-72z" fill="#FFF3E2" />
        <circle cx="117" cy="178" r="12" fill="#2A1A12" />
        <circle cx="187" cy="178" r="12" fill="#2A1A12" />
        <circle cx="121" cy="173" r="4" fill="#fff" />
        <circle cx="191" cy="173" r="4" fill="#fff" />
        <path d="M134 238c0 44 8 58 20 58s20-14 20-58z" fill="#FF6F7D" />
        <path d="M154 246v34" stroke="#D94B5E" strokeWidth="3" strokeLinecap="round" />
        <path d="M122 232c10 18 26 18 32 4 6 14 22 14 32-4" fill="none" stroke="#2A1A12" strokeWidth="5" strokeLinecap="round" />
        <path d="M134 210c0-12 40-12 40 0 0 10-12 20-20 20s-20-10-20-20z" fill="#2A1A12" />
      </g>
      <path d="M96 304c28 22 84 24 116 0l4 18c-30 26-94 26-124 0z" fill="#E2483B" />
      <circle cx="154" cy="338" r="13" fill="#FFC83D" />
      {/* ráfaga: la quinta casi igual */}
      <g transform="translate(206 334)">
        <rect width="72" height="30" rx="15" fill="#10252B" opacity="0.72" />
        <text x="36" y="21" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">5 / 5</text>
      </g>
    </>
  )
}

function Receipt() {
  const rows = [
    ['AGUACATE', '54.00', 176],
    ['TORTILLAS', '24.50', 200],
    ['SALSA', '31.00', 224],
    ['LIMONES', '19.00', 248],
  ] as const
  return (
    <>
      <rect width="300" height="440" fill="#3C57C9" />
      <g fill="#fff" fontSize="13" fontWeight="800">
        <text x="22" y="30">9:41</text>
        <rect x="244" y="20" width="28" height="12" rx="3" fill="none" stroke="#fff" strokeWidth="2" />
        <rect x="247" y="23" width="14" height="6" rx="1" />
      </g>
      <g transform="rotate(2.5 150 220)">
        <path
          d="M52 58h196v300l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10z"
          fill="#FFFDF6"
        />
        <g fill="#1F2440" fontFamily="ui-monospace, Menlo, monospace">
          <text x="150" y="98" textAnchor="middle" fontSize="20" fontWeight="700">LA TIENDITA</text>
          <text x="150" y="117" textAnchor="middle" fontSize="11" opacity="0.65">GRACIAS POR SU COMPRA</text>
          <path d="M72 140h156" stroke="#1F2440" strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />
          {rows.map(([item, price, y]) => (
            <g key={item} fontSize="14">
              <text x="72" y={y}>{item}</text>
              <text x="228" y={y} textAnchor="end">{price}</text>
            </g>
          ))}
          <path d="M72 268h156" stroke="#1F2440" strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />
          <g fontSize="20" fontWeight="700">
            <text x="72" y="296">TOTAL</text>
            <text x="228" y="296" textAnchor="end">$128.50</text>
          </g>
          {[0, 8, 12, 22, 27, 33, 44, 49, 58, 63, 71, 82, 86, 95, 101, 110, 115, 124].map((x, i) => (
            <rect key={x} x={86 + x} y="312" width={i % 3 === 0 ? 5 : 2.5} height="24" />
          ))}
        </g>
      </g>
    </>
  )
}

function Floor({ id }: { id: string }) {
  const scene = (
    <g id={`${id}s`}>
      <g stroke="#E8D9C4" strokeWidth="9" fill="none">
        <path d="M-60 40l420 90M-60 160l420 100M-60 300l420 124M-60 450l420 150" />
        <path d="M30-40L-50 480M140-40l-20 520M232-40l62 520M318-40l128 520" />
      </g>
      <g transform="rotate(-24 190 330)">
        <path d="M120 480V316c0-44 32-72 72-72s70 30 70 74v162z" fill="#E8463C" />
        <path d="M134 322c0-34 24-60 58-60s56 26 56 62c-34-20-80-20-114-2z" fill="#FFF7EC" />
        <path d="M168 336l52 20M220 336l-52 20M168 368l52 20M220 368l-52 20" stroke="#FFF7EC" strokeWidth="10" strokeLinecap="round" />
      </g>
    </g>
  )
  return (
    <>
      <defs>
        <filter id={`${id}blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7 3" />
        </filter>
      </defs>
      <rect width="300" height="440" fill="#B79772" />
      <g filter={`url(#${id}blur)`}>
        {scene}
        <use href={`#${id}s`} transform="translate(22 -12)" opacity="0.5" />
        <use href={`#${id}s`} transform="translate(44 -24)" opacity="0.28" />
      </g>
      {/* un dedo tapando la esquina, como debe ser */}
      <ellipse cx="6" cy="12" rx="78" ry="56" fill="#E79A7B" opacity="0.88" filter={`url(#${id}blur)`} />
    </>
  )
}

function Cake({ id }: { id: string }) {
  const confetti = [
    [32, 52, '#FFE066', 20], [74, 118, '#6C5CE7', -35], [250, 66, '#2EC4B6', 40], [270, 150, '#FFE066', -15],
    [30, 196, '#2EC4B6', 65], [226, 28, '#6C5CE7', 10], [120, 40, '#fff', -50], [258, 232, '#fff', 30], [48, 262, '#6C5CE7', -10],
  ] as const
  return (
    <>
      <defs>
        <radialGradient id={`${id}glow`} cx="0.5" cy="0.34" r="0.55">
          <stop offset="0" stopColor="#FFD9A0" />
          <stop offset="1" stopColor="#F2608A" />
        </radialGradient>
      </defs>
      <rect width="300" height="440" fill={`url(#${id}glow)`} />
      {confetti.map(([x, y, c, r]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="16" height="7" rx="3" fill={c} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {[104, 150, 196].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? -10 : 0})`}>
          <rect x="-6" y="130" width="12" height="52" rx="3" fill="#fff" />
          <path d="M-6 146l12-8M-6 162l12-8M-6 178l12-8" stroke="#5B8DEF" strokeWidth="5" />
          <path d="M0 90c12 14 14 20 11 27-2 7-6 9-11 9s-9-2-11-9c-3-7-1-13 11-27z" fill="#FFB21E" />
          <path d="M0 104c6 8 7 11 5 15-1 3-3 4-5 4s-4-1-5-4c-2-4-1-7 5-15z" fill="#FFF3B0" />
        </g>
      ))}
      <rect x="68" y="178" width="164" height="70" rx="14" fill="#7A3B22" />
      <path d="M68 192c0-8 6-14 14-14h136c8 0 14 6 14 14v10c-9 0-9 22-20 22s-10-18-22-18-10 12-22 12-10-14-22-14-11 26-23 26-10-24-22-24-11 14-22 14-11-10-11-10z" fill="#FFF3E2" />
      <rect x="42" y="248" width="216" height="88" rx="16" fill="#8E472A" />
      <path d="M42 264c0-9 7-16 16-16h184c9 0 16 7 16 16v12c-11 0-11 26-24 26s-12-20-26-20-12 14-26 14-12-16-26-16-13 30-27 30-12-28-26-28-13 16-26 16-12-10-12-10-12 8-23 4z" fill="#FF8FB1" />
      <g fill="#FFE066">
        <circle cx="76" cy="316" r="5" /><circle cx="122" cy="322" r="5" /><circle cx="178" cy="318" r="5" /><circle cx="226" cy="322" r="5" />
      </g>
      <ellipse cx="150" cy="340" rx="136" ry="18" fill="#fff" />
      <path d="M136 356h28l10 44h-48z" fill="#fff" opacity="0.85" />
      <rect y="396" width="300" height="44" fill="#B93A66" />
    </>
  )
}

function Parking({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B3445" />
          <stop offset="1" stopColor="#56627A" />
        </linearGradient>
      </defs>
      <rect width="300" height="440" fill={`url(#${id}wall)`} />
      <g fill="#FFF6D6">
        <rect x="34" y="30" width="78" height="10" rx="5" />
        <rect x="188" y="30" width="78" height="10" rx="5" />
      </g>
      <path d="M34 40h78l26 90H8zM188 40h78l26 90H162z" fill="#FFF6D6" opacity="0.09" />
      <rect y="292" width="300" height="148" fill="#3A404C" />
      <path d="M26 440l44-148M274 440l-44-148" stroke="#F4D35E" strokeWidth="9" />
      <rect x="178" y="66" width="92" height="240" fill="#E9E4DA" />
      <rect x="178" y="90" width="92" height="86" fill="#1F9D8B" />
      <text x="224" y="149" textAnchor="middle" fontSize="46" fontWeight="900" fill="#fff">B2</text>
      <path d="M178 276l92-32v22l-92 32z" fill="#F4D35E" />
      <g>
        <ellipse cx="124" cy="356" rx="112" ry="12" fill="#1B1F27" opacity="0.6" />
        <rect x="34" y="312" width="34" height="42" rx="10" fill="#14161C" />
        <rect x="178" y="312" width="34" height="42" rx="10" fill="#14161C" />
        <path d="M54 256l18-52c3-9 10-14 20-14h62c10 0 17 5 20 14l18 52z" fill="#E8781A" />
        <path d="M70 250l13-40c2-5 5-7 10-7h60c5 0 8 2 10 7l13 40z" fill="#BFE3F2" />
        <path d="M96 250l24-47h20l-24 47z" fill="#fff" opacity="0.5" />
        <rect x="26" y="244" width="194" height="88" rx="28" fill="#FF9416" />
        <circle cx="62" cy="282" r="15" fill="#FFF6D6" />
        <circle cx="184" cy="282" r="15" fill="#FFF6D6" />
        <rect x="94" y="272" width="58" height="16" rx="8" fill="#7A3D00" />
        <rect x="90" y="300" width="66" height="22" rx="4" fill="#fff" />
        <text x="123" y="316" textAnchor="middle" fontSize="13" fontWeight="800" fill="#24201B">AYE-47</text>
      </g>
      <text x="150" y="404" textAnchor="middle" fontSize="38" fontWeight="900" fill="#fff" opacity="0.8">47</text>
    </>
  )
}
