import { useEffect, useRef, useState } from 'react'
import { GAME_BUILDINGS, Mascot, Scene } from '@/ui'
import { playSound, speak } from './audio'
import { useCity } from './city'
import { ErrorBoundary } from './ErrorBoundary'
import { saveResult } from './progress'
import { games } from './registry'
import { ResultScreen } from './ResultScreen'
import { goHome, navigate } from './router'
import { useSettings } from './settings'
import { TopBar } from './TopBar'
import type { GameModule, GameResult } from './types'

interface Finished extends GameResult {
  /** Clădirea ridicată acum (doar prima dată în săptămâna asta). */
  newBuilding: number | null
}

/** Rama comună a tuturor jocurilor: bara de sus, instrucțiunea, salvarea rezultatului. */
export function GameHost({ game }: { game: GameModule }) {
  const { difficulty, sound, disabledGames } = useSettings()
  const visibleGames = games.filter((g) => !disabledGames.includes(g.id))
  const index = visibleGames.findIndex((g) => g.id === game.id)
  const city = useCity(visibleGames)
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<Finished | null>(null)
  const startedAt = useRef(0)
  const finished = useRef(false)

  useEffect(() => {
    startedAt.current = Date.now()
    finished.current = false
    speak(game.instruction, { auto: true })
  }, [game, attempt])

  function handleFinish(gameResult: GameResult) {
    if (finished.current) return
    finished.current = true
    const firstThisWeek = !city.done.has(game.id) && index >= 0
    saveResult({
      ...gameResult,
      gameId: game.id,
      difficulty,
      durationMs: Date.now() - startedAt.current,
      at: new Date().toISOString(),
    })
    playSound('win')
    setResult({ ...gameResult, newBuilding: firstThisWeek ? index : null })
  }

  function playAgain() {
    setResult(null)
    setAttempt((n) => n + 1)
  }

  // Următorul joc neterminat (după ce s-a salvat rezultatul acestuia).
  const next = visibleGames.find((g) => g.id !== game.id && !city.done.has(g.id)) ?? null
  const Game = game.component

  return (
    <div className="host">
      <Scene calm />
      <TopBar
        left={{ icon: 'back', label: 'Înapoi la oraș', onClick: goHome }}
        icon={game.icon}
        title={game.title}
        progressLabel={index >= 0 ? `Joc ${index + 1}/${visibleGames.length}` : 'Joc'}
        segments={visibleGames.map((g) => city.done.has(g.id) || g.id === game.id)}
      />
      <div className="instruction">
        {sound !== 'oprit' ? (
          <button
            type="button"
            className="instruction-icon"
            aria-label="Ascultă instrucțiunea"
            onClick={() => speak(game.instruction)}
          >
            🔊
          </button>
        ) : (
          <span className="instruction-icon" aria-hidden>
            ?
          </span>
        )}
        <span className="instruction-text">{game.instruction}</span>
      </div>
      <main className="host-stage">
        <ErrorBoundary onHome={goHome}>
          <Game key={attempt} difficulty={difficulty} onFinish={handleFinish} />
        </ErrorBoundary>
      </main>
      <Mascot mood="happy" size={130} className="host-mascot" />
      {result && (
        <ResultScreen
          stars={result.stars}
          building={
            result.newBuilding === null
              ? null
              : GAME_BUILDINGS[result.newBuilding % GAME_BUILDINGS.length]
          }
          onAgain={playAgain}
          onHome={goHome}
          onNext={next ? () => navigate({ name: 'game', id: next.id }) : null}
        />
      )}
    </div>
  )
}
