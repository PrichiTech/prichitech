import type { ReactElement } from 'react'
import { artUrl } from './art'

export type MascotMood = 'happy' | 'cheer' | 'think' | 'oops'

interface Props {
  mood?: MascotMood
  size?: number
  className?: string
}

const INK = '#3b2a1e'
const FUR = '#c07a3a'
const FUR_DARK = '#9a5b26'
const MUZZLE = '#f3cf9f'

const EYES: Record<MascotMood, ReactElement> = {
  happy: (
    <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
      <path d="M56 66 Q63 57 70 66" />
      <path d="M90 66 Q97 57 104 66" />
    </g>
  ),
  cheer: (
    <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
      <path d="M56 66 Q63 57 70 66" />
      <path d="M90 66 Q97 57 104 66" />
    </g>
  ),
  think: (
    <g fill={INK}>
      <circle cx="64" cy="60" r="5.5" />
      <circle cx="98" cy="60" r="5.5" />
      <circle cx="66" cy="58" r="1.8" fill="#fff" />
      <circle cx="100" cy="58" r="1.8" fill="#fff" />
    </g>
  ),
  oops: (
    <g fill={INK}>
      <circle cx="63" cy="63" r="6.5" />
      <circle cx="97" cy="63" r="6.5" />
      <circle cx="65" cy="61" r="2" fill="#fff" />
      <circle cx="99" cy="61" r="2" fill="#fff" />
    </g>
  ),
}

const MOUTHS: Record<MascotMood, ReactElement> = {
  happy: (
    <path
      d="M68 96 Q80 106 92 96"
      fill="none"
      stroke={INK}
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  ),
  cheer: (
    <path
      d="M66 94 Q80 114 94 94 Z"
      fill="#e2585f"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  ),
  think: (
    <path d="M72 99 L90 97" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
  ),
  oops: <ellipse cx="80" cy="100" rx="6" ry="7" fill={INK} />,
}

/** Brațe diferite pentru fiecare stare: deget mare, brațe sus, mâna la bărbie, mâinile la obraji. */
const ARMS: Record<MascotMood, ReactElement> = {
  happy: (
    <g stroke={INK} strokeWidth="3" fill={FUR}>
      <ellipse cx="44" cy="134" rx="11" ry="16" transform="rotate(20 44 134)" />
      <ellipse cx="122" cy="118" rx="11" ry="17" transform="rotate(-25 122 118)" />
      <circle cx="130" cy="102" r="10" />
      <rect x="126" y="84" width="8" height="16" rx="4" />
    </g>
  ),
  cheer: (
    <g stroke={INK} strokeWidth="3" fill={FUR}>
      <ellipse cx="30" cy="96" rx="10" ry="20" transform="rotate(-30 30 96)" />
      <ellipse cx="130" cy="96" rx="10" ry="20" transform="rotate(30 130 96)" />
      <circle cx="22" cy="76" r="10" />
      <circle cx="138" cy="76" r="10" />
    </g>
  ),
  think: (
    <g stroke={INK} strokeWidth="3" fill={FUR}>
      <ellipse cx="44" cy="134" rx="11" ry="16" transform="rotate(20 44 134)" />
      <ellipse cx="108" cy="124" rx="10" ry="18" transform="rotate(-40 108 124)" />
      <circle cx="96" cy="112" r="10" />
    </g>
  ),
  oops: (
    <g stroke={INK} strokeWidth="3" fill={FUR}>
      <ellipse cx="38" cy="104" rx="10" ry="20" transform="rotate(-10 38 104)" />
      <ellipse cx="122" cy="104" rx="10" ry="20" transform="rotate(10 122 104)" />
      <circle cx="44" cy="86" r="10" />
      <circle cx="116" cy="86" r="10" />
    </g>
  ),
}

/** Castorul constructor, mascota aplicației. Arată copilului ce se întâmplă fără cuvinte. */
export function Mascot({ mood = 'happy', size = 120, className }: Props) {
  const url = artUrl(`castor-${mood}`)
  if (url) {
    return (
      <img
        src={url}
        width={size}
        className={className}
        alt="Castorul constructor"
        draggable={false}
      />
    )
  }
  return (
    <svg
      viewBox="0 0 160 175"
      width={size}
      height={(size * 175) / 160}
      className={className}
      role="img"
      aria-label="Castorul constructor"
    >
      {/* coada */}
      <g transform="rotate(35 132 146)">
        <ellipse cx="132" cy="146" rx="18" ry="28" fill={FUR_DARK} stroke={INK} strokeWidth="3" />
        <path
          d="M120 132 L144 132 M118 146 L146 146 M120 160 L144 160 M132 120 L132 172"
          stroke={INK}
          strokeWidth="1.5"
          opacity="0.45"
        />
      </g>
      {/* corpul și salopeta */}
      <ellipse cx="80" cy="138" rx="38" ry="34" fill={FUR} stroke={INK} strokeWidth="3" />
      <path
        d="M50 140 Q50 172 80 172 Q110 172 110 140 L110 128 L50 128 Z"
        fill="#4a7fd6"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="62"
        y="118"
        width="36"
        height="22"
        rx="5"
        fill="#4a7fd6"
        stroke={INK}
        strokeWidth="3"
      />
      <circle cx="68" cy="126" r="3" fill="#ffc93c" />
      <circle cx="92" cy="126" r="3" fill="#ffc93c" />
      {/* urechile */}
      <circle cx="46" cy="44" r="11" fill={FUR_DARK} stroke={INK} strokeWidth="3" />
      <circle cx="114" cy="44" r="11" fill={FUR_DARK} stroke={INK} strokeWidth="3" />
      {/* capul */}
      <ellipse cx="80" cy="74" rx="44" ry="42" fill={FUR} stroke={INK} strokeWidth="3" />
      <ellipse cx="80" cy="92" rx="26" ry="19" fill={MUZZLE} />
      <ellipse cx="50" cy="84" rx="7" ry="4" fill="#f39aa0" opacity="0.8" />
      <ellipse cx="110" cy="84" rx="7" ry="4" fill="#f39aa0" opacity="0.8" />
      {EYES[mood]}
      <ellipse cx="80" cy="81" rx="8.5" ry="6" fill={INK} />
      <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
        <path d="M56 88 L40 85 M56 93 L40 95" />
        <path d="M104 88 L120 85 M104 93 L120 95" />
      </g>
      {MOUTHS[mood]}
      {mood !== 'oops' && (
        <g>
          <rect
            x="72"
            y="97"
            width="16"
            height="12"
            rx="3"
            fill="#fff"
            stroke={INK}
            strokeWidth="2"
          />
          <path d="M80 97 L80 109" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {/* casca de constructor */}
      <path
        d="M38 50 Q38 14 80 14 Q122 14 122 50 Z"
        fill="#ffc93c"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="74"
        y="13"
        width="12"
        height="36"
        rx="5"
        fill="#ffdd75"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="30"
        y="46"
        width="100"
        height="11"
        rx="5.5"
        fill="#f2b51e"
        stroke={INK}
        strokeWidth="3"
      />
      {ARMS[mood]}
    </svg>
  )
}
