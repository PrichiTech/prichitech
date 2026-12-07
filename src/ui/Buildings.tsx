import { artUrl } from './art'
import type { ReactElement } from 'react'

/*
 * Ilustrațiile orașului: clădirile se „construiesc” pe măsură ce copilul termină jocuri.
 * Toate au același viewBox (220 × 170) și aceeași linie de contur, ca să arate unitar.
 */
const INK = '#3d3357'
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const }
const WALL = '#fbe9c8'
const GLASS = '#8fd0f2'

function Window({ x, y, w = 26, h = 26 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={GLASS} {...S} />
      <path
        d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`}
        stroke={INK}
        strokeWidth="2"
      />
    </g>
  )
}

function Door({
  x,
  y,
  w = 30,
  h = 42,
  color = '#4a7fd6',
}: {
  x: number
  y: number
  w?: number
  h?: number
  color?: string
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={color} {...S} />
      <circle cx={x + w - 8} cy={y + h / 2 + 4} r="2.5" fill="#ffc93c" />
    </g>
  )
}

function Awning({
  x,
  y,
  w,
  colors,
}: {
  x: number
  y: number
  w: number
  colors: [string, string]
}) {
  const stripes = 7
  const sw = w / stripes
  return (
    <g>
      {Array.from({ length: stripes }, (_, i) => (
        <path
          key={i}
          d={`M${x + i * sw} ${y} h${sw} v22 q${-sw / 2} 10 ${-sw} 0 z`}
          fill={colors[i % 2]}
          {...S}
        />
      ))}
    </g>
  )
}

const School = (
  <>
    <rect x="34" y="72" width="152" height="86" fill={WALL} {...S} />
    <path d="M22 76 L110 28 L198 76 Z" fill="#e2574c" {...S} />
    <line x1="110" y1="28" x2="110" y2="4" stroke={INK} strokeWidth="3" />
    <path d="M110 5 L130 10 L110 16 Z" fill="#ef6f6c" {...S} strokeWidth={2} />
    <circle cx="110" cy="60" r="12" fill="#fff" {...S} />
    <path
      d="M102 60 Q106 56 110 60 Q114 56 118 60 V66 Q114 62 110 66 Q106 62 102 66 Z"
      fill="#4a7fd6"
    />
    <Window x={48} y={88} />
    <Window x={146} y={88} />
    <Window x={48} y={124} />
    <Window x={146} y={124} />
    <Door x={94} y={116} w={32} h={42} />
    <line x1="110" y1="116" x2="110" y2="158" stroke={INK} strokeWidth="2" />
  </>
)

const IceCream = (
  <>
    <rect x="40" y="70" width="140" height="88" fill="#fff5e6" {...S} />
    <rect x="36" y="58" width="148" height="14" rx="4" fill="#e2574c" {...S} />
    <Awning x={40} y={72} w={140} colors={['#e2574c', '#ffffff']} />
    <rect x="54" y="108" width="62" height="40" rx="4" fill={GLASS} {...S} />
    <Door x={132} y={110} w={32} h={48} color="#9b7fe0" />
    <path d="M110 26 L100 54 L120 54 Z" fill="#f2b766" {...S} />
    <circle cx="110" cy="24" r="14" fill="#f7a8c8" {...S} />
    <rect x="58" y="146" width="54" height="10" rx="3" fill="#7ac36a" {...S} strokeWidth={2} />
  </>
)

const House = (
  <>
    <rect x="52" y="78" width="116" height="80" fill={WALL} {...S} />
    <rect x="132" y="34" width="16" height="30" fill="#b5654a" {...S} />
    <path d="M38 82 L110 30 L182 82 Z" fill="#e2574c" {...S} />
    <Window x={66} y={96} w={30} h={28} />
    <Window x={124} y={96} w={30} h={28} />
    <Door x={95} y={116} w={30} h={42} />
    <ellipse cx="62" cy="156" rx="14" ry="8" fill="#7ac36a" {...S} strokeWidth={2} />
    <ellipse cx="158" cy="156" rx="14" ry="8" fill="#7ac36a" {...S} strokeWidth={2} />
  </>
)

const Bakery = (
  <>
    <rect x="44" y="74" width="132" height="84" fill="#f6dcb4" {...S} />
    <path d="M32 78 L60 40 H160 L188 78 Z" fill="#a86a3d" {...S} />
    <ellipse cx="110" cy="58" rx="26" ry="12" fill="#f2b766" {...S} />
    <path d="M96 52 L100 64 M108 50 L111 66 M120 52 L122 64" stroke={INK} strokeWidth="2" />
    <rect x="56" y="96" width="58" height="40" rx="4" fill={GLASS} {...S} />
    <Door x={130} y={110} w={32} h={48} color="#e0874c" />
  </>
)

const Library = (
  <>
    <path d="M26 66 L110 26 L194 66 Z" fill="#9b7fe0" {...S} />
    <rect x="30" y="66" width="160" height="12" fill="#c9b8f5" {...S} />
    {[46, 80, 128, 162].map((x) => (
      <rect key={x} x={x} y="78" width="12" height="66" fill="#fff" {...S} />
    ))}
    <rect x="34" y="78" width="152" height="66" fill="none" {...S} />
    <Door x={96} y={102} w={28} h={42} color="#8a5a2b" />
    <rect x="24" y="144" width="172" height="8" fill="#ddd3c3" {...S} />
    <rect x="18" y="152" width="184" height="8" fill="#ddd3c3" {...S} />
    <circle cx="110" cy="50" r="8" fill="#ffc93c" {...S} strokeWidth={2} />
  </>
)

const FireStation = (
  <>
    <rect x="36" y="64" width="148" height="94" fill="#ef6f6c" {...S} />
    <rect x="30" y="54" width="160" height="14" rx="4" fill="#c94b48" {...S} />
    <rect x="52" y="94" width="56" height="64" rx="4" fill="#fdf3e1" {...S} />
    {[106, 118, 130, 142].map((y) => (
      <line key={y} x1="52" y1={y} x2="108" y2={y} stroke={INK} strokeWidth="2" />
    ))}
    <Window x={124} y={84} w={44} h={28} />
    <circle cx="146" cy="138" r="12" fill="#ffc93c" {...S} />
    <rect x="96" y="24" width="28" height="30" fill="#ef6f6c" {...S} />
    <circle cx="110" cy="38" r="7" fill="#fff" {...S} strokeWidth={2} />
  </>
)

const ToyShop = (
  <>
    <rect x="42" y="70" width="136" height="88" fill="#bde0fe" {...S} />
    <Awning x={42} y={70} w={136} colors={['#ffc93c', '#ffffff']} />
    <rect x="56" y="108" width="60" height="40" rx="4" fill={GLASS} {...S} />
    <circle cx="74" cy="126" r="8" fill="#ef6f6c" {...S} strokeWidth={2} />
    <rect x="88" y="120" width="16" height="16" fill="#7ac36a" {...S} strokeWidth={2} />
    <Door x={132} y={110} w={32} h={48} color="#ef6f6c" />
    <line x1="150" y1="68" x2="160" y2="24" stroke={INK} strokeWidth="2" />
    <ellipse cx="162" cy="18" rx="12" ry="15" fill="#f15bb5" {...S} />
    <line x1="80" y1="68" x2="70" y2="30" stroke={INK} strokeWidth="2" />
    <ellipse cx="68" cy="24" rx="11" ry="14" fill="#4dc9ff" {...S} />
  </>
)

const FlowerShop = (
  <>
    <rect x="44" y="72" width="132" height="86" fill="#fff5e6" {...S} />
    <Awning x={44} y={72} w={132} colors={['#52b788', '#ffffff']} />
    <rect x="58" y="108" width="58" height="38" rx="4" fill={GLASS} {...S} />
    <Door x={130} y={110} w={32} h={48} color="#52b788" />
    {[64, 88, 112].map((x, i) => (
      <g key={x}>
        <rect x={x - 8} y="146" width="16" height="12" fill="#c46b3d" {...S} strokeWidth={2} />
        <circle
          cx={x}
          cy="140"
          r="7"
          fill={['#f15bb5', '#ffc93c', '#ef6f6c'][i]}
          {...S}
          strokeWidth={2}
        />
      </g>
    ))}
    <circle cx="110" cy="46" r="18" fill="#fff" {...S} />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle
        key={a}
        cx={110 + 8 * Math.cos((a * Math.PI) / 180)}
        cy={46 + 8 * Math.sin((a * Math.PI) / 180)}
        r="5.5"
        fill="#f15bb5"
      />
    ))}
    <circle cx="110" cy="46" r="4" fill="#ffc93c" />
  </>
)

const Playground = (
  <>
    <rect x="40" y="70" width="8" height="88" fill="#4a7fd6" {...S} strokeWidth={2} />
    <rect x="92" y="70" width="8" height="88" fill="#4a7fd6" {...S} strokeWidth={2} />
    <path d="M30 72 L70 40 L110 72 Z" fill="#ef6f6c" {...S} />
    <rect x="40" y="100" width="60" height="10" fill="#ffc93c" {...S} strokeWidth={2} />
    <path d="M100 104 Q130 110 150 156 L136 158 Q120 122 100 116 Z" fill="#ffc93c" {...S} />
    {[118, 130, 142].map((y) => (
      <line key={y} x1="40" y1={y} x2="48" y2={y} stroke={INK} strokeWidth="2" />
    ))}
    <path
      d="M150 158 L168 64 L200 158"
      fill="none"
      stroke="#e0874c"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <line
      x1="160"
      y1="66"
      x2="200"
      y2="66"
      stroke="#e0874c"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <line x1="176" y1="66" x2="172" y2="118" stroke={INK} strokeWidth="2" />
    <line x1="190" y1="66" x2="194" y2="118" stroke={INK} strokeWidth="2" />
    <rect x="168" y="116" width="30" height="7" rx="3" fill="#ef6f6c" {...S} strokeWidth={2} />
  </>
)

const Carousel = (
  <>
    <path d="M30 70 Q110 10 190 70 Z" fill="#f15bb5" {...S} />
    <path d="M30 70 L190 70" stroke={INK} strokeWidth="3" />
    {[50, 90, 130, 170].map((x) => (
      <line key={x} x1={x} y1="70" x2={x} y2="140" stroke={INK} strokeWidth="3" />
    ))}
    <path d="M36 110 q14 -12 28 0 l-2 12 h-24 z" fill="#ffc93c" {...S} strokeWidth={2} />
    <path d="M116 104 q14 -12 28 0 l-2 12 h-24 z" fill="#4dc9ff" {...S} strokeWidth={2} />
    <ellipse cx="110" cy="146" rx="86" ry="12" fill="#ffd6a5" {...S} />
    <circle cx="110" cy="24" r="7" fill="#ffc93c" {...S} strokeWidth={2} />
  </>
)

export interface Building {
  /** Numele fișierului pictat din `src/ui/art/` care, dacă există, înlocuiește desenul SVG. */
  file: string
  art: ReactElement
}

/** Clădirile pentru jocuri, în ordinea în care sunt puse pe hartă. */
export const GAME_BUILDINGS: readonly Building[] = [
  { file: 'cladire-1-scoala', art: School },
  { file: 'cladire-2-cofetarie', art: IceCream },
  { file: 'cladire-3-biblioteca', art: Library },
  { file: 'cladire-4-brutarie', art: Bakery },
  { file: 'cladire-5-pompieri', art: FireStation },
  { file: 'cladire-6-jucarii', art: ToyShop },
  { file: 'cladire-7-florarie', art: FlowerShop },
  { file: 'cladire-8-casa', art: House },
]

/** Clădirile bonus, câte una pe săptămână, când copilul termină toate jocurile. */
export const BONUS_BUILDINGS: readonly (Building & { name: string })[] = [
  { name: 'Loc de joacă', file: 'bonus-loc-de-joaca', art: Playground },
  { name: 'Carusel', file: 'bonus-carusel', art: Carousel },
]

/** O imagine pictată din `src/ui/art/`, dacă există; altfel desenul SVG primit. */
function Painted({
  file,
  className,
  children,
}: {
  file: string
  className?: string
  children: ReactElement
}) {
  const url = artUrl(file)
  if (url) return <img src={url} className={className} alt="" draggable={false} />
  return (
    <svg viewBox="0 0 220 170" className={className} aria-hidden>
      {children}
    </svg>
  )
}

export function BuildingArt({ building, className }: { building: Building; className?: string }) {
  return (
    <Painted file={building.file} className={className}>
      {building.art}
    </Painted>
  )
}

/** Șantierul: apare în locul clădirii până când copilul termină jocul în săptămâna curentă. */
export function ConstructionSite({ className }: { className?: string }) {
  const url = artUrl('santier')
  if (url) return <img src={url} className={className} alt="" draggable={false} />
  return (
    <svg viewBox="0 0 220 170" className={className} aria-hidden>
      <g fill="none" stroke="#c98b4a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 140 L80 70 L120 140" />
        <path d="M100 140 L140 70 L180 140" />
        <path d="M80 70 L140 70" />
        <path d="M58 108 H102 M118 108 H162" />
      </g>
      <rect x="44" y="132" width="50" height="16" fill="#b0aba3" {...S} strokeWidth={2} />
      {[0, 1, 2].map((row) =>
        Array.from({ length: 3 - row }, (_, i) => (
          <rect
            key={`${row}-${i}`}
            x={126 + i * 20 + row * 10}
            y={136 - row * 12}
            width="20"
            height="12"
            fill="#d9714e"
            {...S}
            strokeWidth={2}
          />
        )),
      )}
      <g stroke="#c98b4a" strokeWidth="5" strokeLinecap="round">
        {[16, 44, 176, 204].map((x) => (
          <line key={x} x1={x} y1="128" x2={x} y2="162" />
        ))}
        <line x1="16" y1="140" x2="44" y2="140" />
        <line x1="176" y1="140" x2="204" y2="140" />
      </g>
      <g>
        <rect x="150" y="146" width="40" height="10" fill="#fff" {...S} strokeWidth={2} />
        <path d="M156 146 l8 10 M168 146 l8 10 M180 146 l8 10" stroke="#ef6f6c" strokeWidth="4" />
      </g>
    </svg>
  )
}

/** Cufărul cu bonus. */
export function TreasureChest({ className, open = false }: { className?: string; open?: boolean }) {
  const url = artUrl('cufar')
  if (url) return <img src={url} className={className} alt="" draggable={false} />
  return (
    <svg viewBox="0 0 220 170" className={className} aria-hidden>
      <rect x="54" y="82" width="112" height="70" rx="8" fill="#9b5de5" {...S} />
      {open ? (
        <path d="M54 82 L64 34 H156 L166 82 Z" fill="#b388f0" {...S} />
      ) : (
        <path d="M54 82 Q54 44 110 44 Q166 44 166 82 Z" fill="#b388f0" {...S} />
      )}
      <rect x="52" y="78" width="116" height="10" fill="#ffc93c" {...S} strokeWidth={2} />
      <rect x="98" y="70" width="24" height="30" rx="4" fill="#ffc93c" {...S} />
      <path
        d="M110 108 l5 10 11 1 -8 8 2 11 -10 -6 -10 6 2 -11 -8 -8 11 -1 z"
        fill="#ffc93c"
        {...S}
        strokeWidth={2}
      />
    </svg>
  )
}
