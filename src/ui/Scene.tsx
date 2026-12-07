import { artUrl } from './art'
/**
 * Decorul aplicației: cer, soare, nori, dealuri și iarbă.
 * Stă în spatele ecranelor; în jocuri e mai estompat, ca să nu distragă atenția.
 */
export function Scene({ calm = false }: { calm?: boolean }) {
  const url = artUrl('fundal')
  if (url) {
    return (
      <img
        src={url}
        className={`ui-scene ui-scene--img${calm ? ' ui-scene--calm' : ''}`}
        alt=""
        draggable={false}
      />
    )
  }
  return (
    <svg
      className={`ui-scene${calm ? ' ui-scene--calm' : ''}`}
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="ui-scene-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3f7" />
          <stop offset="1" stopColor="#d6f0fb" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#ui-scene-sky)" />
      <g className="ui-scene-sun">
        <circle cx="1440" cy="130" r="62" fill="#ffd84d" />
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i * Math.PI) / 5
          return (
            <line
              key={i}
              x1={1440 + 82 * Math.cos(a)}
              y1={130 + 82 * Math.sin(a)}
              x2={1440 + 108 * Math.cos(a)}
              y2={130 + 108 * Math.sin(a)}
              stroke="#ffd84d"
              strokeWidth="12"
              strokeLinecap="round"
            />
          )
        })}
      </g>
      <g fill="#fff" opacity="0.95">
        <path d="M150 150 a40 40 0 0 1 70 -30 a52 52 0 0 1 96 18 a36 36 0 0 1 4 72 h-160 a30 30 0 0 1 -10 -60 z" />
        <path d="M760 110 a30 30 0 0 1 54 -22 a40 40 0 0 1 74 14 a28 28 0 0 1 2 56 h-124 a24 24 0 0 1 -6 -48 z" />
      </g>
      <path d="M0 330 Q200 230 420 300 T860 280 T1300 290 T1600 260 V1000 H0 Z" fill="#a8dc86" />
      <path d="M0 380 Q260 300 520 370 T1040 350 T1600 340 V1000 H0 Z" fill="#8fcf63" />
      <path d="M0 440 Q400 390 800 430 T1600 420 V1000 H0 Z" fill="#7cc356" />
      <g>
        <rect x="90" y="300" width="70" height="46" fill="#f4e1c1" />
        <path d="M82 304 L125 268 L168 304 Z" fill="#d98c8c" />
        <rect x="1240" y="290" width="62" height="40" fill="#f4e1c1" />
        <path d="M1232 294 L1271 262 L1310 294 Z" fill="#d98c8c" />
      </g>
    </svg>
  )
}
