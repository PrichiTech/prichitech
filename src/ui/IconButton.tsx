import type { ReactElement } from 'react'
import { playSound } from '@/core'

/** Pictogramele albe ale butoanelor din colțuri. */
const ICONS: Record<string, ReactElement> = {
  home: <path d="M8 22 L24 8 L40 22 V40 H30 V30 H18 V40 H8 Z" />,
  back: <path d="M30 10 L16 24 L30 38 M17 24 H40" fill="none" strokeWidth="6" />,
  settings: (
    <path
      fillRule="evenodd"
      d="M21 4 h6 l1.5 5.5 4.5 2.6 5.5-1.6 3 5.2-4 4 v5.2 l4 4-3 5.2-5.5-1.6-4.5 2.6 L27 44 h-6 l-1.5-5.5-4.5-2.6-5.5 1.6-3-5.2 4-4 v-5.2 l-4-4 3-5.2 5.5 1.6 4.5-2.6 Z M24 17 a7 7 0 1 0 0.01 0 Z"
    />
  ),
  replay: <path d="M38 24 A14 14 0 1 1 33.9 14.1 M34 6 V15 H25" fill="none" strokeWidth="6" />,
  next: <path d="M18 10 L32 24 L18 38" fill="none" strokeWidth="7" />,
  sound: (
    <>
      <path d="M8 18 H16 L26 9 V39 L16 30 H8 Z" />
      <path d="M32 17 Q37 24 32 31 M37 12 Q46 24 37 36" fill="none" strokeWidth="4" />
    </>
  ),
}

interface Props {
  /** Numele unei pictograme (home, back, settings, replay, next, sound) sau un emoji. */
  icon: string
  /** Textul pentru adulți și cititoare de ecran. */
  label: string
  onClick: () => void
  size?: 'md' | 'lg'
  color?: string
}

/** Buton mare, cu pictogramă albă (minim 2 cm pe tabletă). */
export function IconButton({ icon, label, onClick, size = 'md', color }: Props) {
  const svg = ICONS[icon]
  return (
    <button
      type="button"
      className={`ui-icon-btn ui-icon-btn--${size}`}
      style={color ? { background: color } : undefined}
      aria-label={label}
      title={label}
      onClick={() => {
        playSound('tap')
        onClick()
      }}
    >
      {svg ? (
        <svg
          viewBox="0 0 48 48"
          className="ui-icon-svg"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={0}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          {svg}
        </svg>
      ) : (
        <span aria-hidden>{icon}</span>
      )}
    </button>
  )
}
