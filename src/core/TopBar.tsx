import type { ReactNode } from 'react'
import { IconButton } from '@/ui'
import { navigate } from './router'

interface Props {
  /** Butonul din stânga: „home” pe hartă nu are sens, deci acolo lipsește. */
  left?: { icon: 'home' | 'back'; label: string; onClick: () => void }
  icon: ReactNode
  title: string
  progressLabel: string
  /** Câte o liniuță pentru fiecare clădire: plină dacă e gata. */
  segments: readonly boolean[]
}

/** Bara de sus, comună hărții și jocurilor: titlul, progresul săptămânii și rotița de setări. */
export function TopBar({ left, icon, title, progressLabel, segments }: Props) {
  return (
    <header className="topbar">
      {left ? (
        <IconButton icon={left.icon} label={left.label} onClick={left.onClick} />
      ) : (
        <span className="topbar-spacer" />
      )}
      <div className="topbar-pill">
        <span className="topbar-icon" aria-hidden>
          {icon}
        </span>
        <h1 className="topbar-title">{title}</h1>
        <span className="topbar-divider" />
        <div className="topbar-progress" aria-label={progressLabel}>
          <span className="topbar-progress-label">{progressLabel}</span>
          <span className="topbar-bar">
            {segments.map((on, i) => (
              <i key={i} className={on ? 'is-on' : undefined} />
            ))}
          </span>
        </div>
      </div>
      {/* Rotița duce la zona învățătoarei, protejată cu PIN. */}
      <IconButton
        icon="settings"
        label="Setări (învățătoare)"
        onClick={() => navigate({ name: 'teacher' })}
      />
    </header>
  )
}
