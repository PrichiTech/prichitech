import type { ReactElement } from 'react'
import { BuildingArt, Confetti, IconButton, Mascot, StarsView } from '@/ui'
import type { Stars } from './types'

interface Props {
  stars: Stars
  /** Clădirea ridicată în oraș, dacă jocul a fost terminat prima dată săptămâna asta. */
  building: ReactElement | null
  onAgain: () => void
  onHome: () => void
  onNext: (() => void) | null
}

export function ResultScreen({ stars, building, onAgain, onHome, onNext }: Props) {
  return (
    <div className="result-overlay" role="dialog" aria-label="Joc terminat">
      <Confetti />
      <Mascot mood="cheer" size={200} className="result-mascot" />
      <div className="result-card ui-pop">
        <p className="result-title">Bravo!</p>
        <StarsView count={stars} />
        {building && (
          <div className="result-building">
            <BuildingArt art={building} className="result-building-art ui-float" />
            <span>Ai construit o clădire!</span>
          </div>
        )}
        <div className="result-actions">
          <IconButton
            icon="replay"
            label="Din nou"
            size="lg"
            color="var(--green)"
            onClick={onAgain}
          />
          <IconButton icon="home" label="Înapoi la oraș" size="lg" onClick={onHome} />
          {onNext && (
            <IconButton
              icon="next"
              label="Jocul următor"
              size="lg"
              color="var(--yellow)"
              onClick={onNext}
            />
          )}
        </div>
      </div>
    </div>
  )
}
