import { useState, type CSSProperties } from 'react'
import {
  BONUS_BUILDINGS,
  type Building,
  BuildingArt,
  ConstructionSite,
  Confetti,
  GAME_BUILDINGS,
  Mascot,
  Scene,
  TreasureChest,
} from '@/ui'
import { playSound } from './audio'
import { claimBonus, useCity } from './city'
import { games, panels } from './registry'
import { navigate } from './router'
import { useSettings } from './settings'
import { TopBar } from './TopBar'

/*
 * Locurile de pe hartă (centrul fiecărui teren), într-un sistem de 1600 × 1000.
 * Jocurile ocupă locurile în ordinea din registru; cufărul are locul lui, jos la mijloc.
 */
const SLOTS: readonly (readonly [number, number])[] = [
  [230, 400],
  [610, 360],
  [990, 360],
  [1370, 400],
  [220, 690],
  [1380, 680],
  [480, 930],
  [1100, 900],
]
const BONUS_SLOT = [790, 950] as const
const PARK = [800, 545] as const
const PLOT_W = 310

/** Poziția terenului: (x, y) e mijlocul de jos al clădirii, unde stă eticheta. */
function plotStyle([x, y]: readonly [number, number]): CSSProperties {
  return {
    left: `${((x - PLOT_W / 2) / 1600) * 100}%`,
    top: `${((y - PLOT_W * 0.92) / 1000) * 100}%`,
    width: `${(PLOT_W / 1600) * 100}%`,
  }
}

/** Drumul de la parcul din mijloc până la un teren. */
function roadPath([x, y]: readonly [number, number]) {
  const [px, py] = PARK
  const ty = y - 100
  return `M${px} ${py} Q${(px + x) / 2} ${ty} ${x} ${ty}`
}

function RewardDialog({
  bonus,
  onPlace,
}: {
  bonus: Building & { name: string }
  onPlace: () => void
}) {
  return (
    <div className="reward-overlay" role="dialog" aria-label="Clădire nouă">
      <Confetti />
      <Mascot mood="cheer" size={200} className="reward-mascot" />
      <div className="reward-card ui-pop">
        <p className="reward-title">Bravo!</p>
        <p className="reward-text">Ai câștigat o clădire nouă!</p>
        <BuildingArt building={bonus} className="reward-art ui-float" />
        <p className="reward-name">{bonus.name}</p>
        <button type="button" className="big-yellow-btn" onClick={onPlace}>
          Pune în oraș <span aria-hidden>›</span>
        </button>
      </div>
    </div>
  )
}

export function HomeScreen() {
  const { disabledGames } = useSettings()
  const visibleGames = games
    .filter((game) => !disabledGames.includes(game.id))
    .slice(0, SLOTS.length)
  const kidPanels = panels.filter((panel) => panel.audience === 'copii')
  const city = useCity(visibleGames)
  const [rewardOpen, setRewardOpen] = useState(false)
  const [chestShake, setChestShake] = useState(0)
  const bonus = BONUS_BUILDINGS[city.week % BONUS_BUILDINGS.length]
  const allDone = city.built === city.total

  function openGame(id: string) {
    playSound('tap')
    navigate({ name: 'game', id })
  }

  function openChest() {
    if (city.bonusReady) {
      playSound('win')
      setRewardOpen(true)
    } else if (!city.bonusClaimed) {
      // Cufărul se deschide doar după toate jocurile.
      playSound('oops')
      setChestShake((n) => n + 1)
    }
  }

  function continueCity() {
    if (city.next) openGame(city.next.id)
    else openChest()
  }

  return (
    <div className="city">
      <Scene />
      <TopBar
        icon="👷"
        title="Orașul în construcție"
        progressLabel={`Progres: ${city.built}/${city.total}`}
        segments={[...visibleGames.map((game) => city.done.has(game.id)), city.bonusClaimed]}
      />

      <main className="city-map">
        <svg className="city-ground" viewBox="0 0 1600 1000" aria-hidden>
          {[...visibleGames.map((_, i) => SLOTS[i]), BONUS_SLOT].map((slot, i) => (
            <g key={i}>
              <path d={roadPath(slot)} className="city-road" />
              <path d={roadPath(slot)} className="city-road-line" />
            </g>
          ))}
          <ellipse
            cx={PARK[0]}
            cy={PARK[1]}
            rx="170"
            ry="110"
            className="city-road"
            strokeWidth="34"
          />
          <ellipse cx={PARK[0]} cy={PARK[1]} rx="150" ry="94" fill="#8fd36a" />
          <g className="city-park" transform="translate(0 -45)">
            <ellipse
              cx="800"
              cy="610"
              rx="48"
              ry="18"
              fill="#dfe6ee"
              stroke="#9aa6b5"
              strokeWidth="3"
            />
            <ellipse cx="800" cy="604" rx="36" ry="11" fill="#7ccbf2" />
            <path
              d="M800 600 Q790 560 776 572 M800 600 Q810 560 824 572 M800 600 V556"
              stroke="#7ccbf2"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="712" cy="560" r="30" fill="#5fae45" />
            <circle cx="892" cy="560" r="28" fill="#5fae45" />
            <circle cx="704" cy="552" r="5" fill="#f7a8c8" />
            <circle cx="900" cy="552" r="5" fill="#f7a8c8" />
            <rect x="700" y="620" width="56" height="10" rx="3" fill="#b5784a" />
            <rect x="704" y="630" width="5" height="14" fill="#8a5a2b" />
            <rect x="747" y="630" width="5" height="14" fill="#8a5a2b" />
            <rect x="884" y="560" width="6" height="80" fill="#3d3357" />
            <rect
              x="876"
              y="548"
              width="22"
              height="18"
              rx="4"
              fill="#ffe28a"
              stroke="#3d3357"
              strokeWidth="3"
            />
          </g>
        </svg>

        {visibleGames.map((game, i) => {
          const built = city.done.has(game.id)
          return (
            <button
              key={game.id}
              type="button"
              className={`plot${built ? ' plot--built' : ''}`}
              style={plotStyle(SLOTS[i])}
              onClick={() => openGame(game.id)}
              aria-label={`${game.title}${built ? ' (gata)' : ''}`}
            >
              <span className="plot-pad" />
              {built ? (
                <BuildingArt
                  building={GAME_BUILDINGS[i % GAME_BUILDINGS.length]}
                  className="plot-art"
                />
              ) : (
                <>
                  <ConstructionSite className="plot-art" />
                  <span className="plot-sign" aria-hidden>
                    {game.icon}
                  </span>
                </>
              )}
              <span className="plot-label">
                <span className="plot-label-icon" aria-hidden>
                  {game.icon}
                </span>
                {game.title}
              </span>
              {built && (
                <span className="plot-check" aria-hidden>
                  ✔
                </span>
              )}
            </button>
          )
        })}

        {visibleGames.length > 0 && (
          <button
            key={chestShake}
            type="button"
            className={[
              'plot',
              city.bonusClaimed ? 'plot--built' : '',
              city.bonusReady ? 'plot--glow' : '',
              !city.bonusReady && !city.bonusClaimed ? 'plot--locked' : '',
              chestShake > 0 ? 'ui-shake' : '',
            ].join(' ')}
            style={plotStyle(BONUS_SLOT)}
            onClick={openChest}
            aria-label={city.bonusClaimed ? bonus.name : 'Bonus'}
          >
            <span className="plot-pad" />
            {city.bonusClaimed ? (
              <BuildingArt building={bonus} className="plot-art" />
            ) : (
              <TreasureChest className="plot-art" />
            )}
            <span className="plot-label">
              <span className="plot-label-icon" aria-hidden>
                ⭐
              </span>
              {city.bonusClaimed ? bonus.name : 'Bonus'}
            </span>
            {city.bonusClaimed && (
              <span className="plot-check" aria-hidden>
                ✔
              </span>
            )}
          </button>
        )}

        {visibleGames.length === 0 && (
          <p className="city-empty">Niciun joc activ. Învățătoarea le poate activa din ⚙️.</p>
        )}
      </main>

      {kidPanels.length > 0 && (
        <nav className="city-panels">
          {kidPanels.map((panel) => (
            <button
              key={panel.id}
              type="button"
              className="city-panel-btn"
              style={{ background: panel.color }}
              aria-label={panel.title}
              onClick={() => {
                playSound('tap')
                navigate({ name: 'panel', id: panel.id })
              }}
            >
              {panel.icon}
            </button>
          ))}
        </nav>
      )}

      <Mascot mood={allDone ? 'cheer' : 'happy'} size={190} className="city-mascot ui-float" />

      {!allDone && visibleGames.length > 0 && (
        <button type="button" className="big-yellow-btn city-continue" onClick={continueCity}>
          Continuă <span aria-hidden>›</span>
        </button>
      )}

      {rewardOpen && (
        <RewardDialog
          bonus={bonus}
          onPlace={() => {
            playSound('success')
            claimBonus()
            setRewardOpen(false)
          }}
        />
      )}
    </div>
  )
}
