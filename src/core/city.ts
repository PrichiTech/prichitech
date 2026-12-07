import { useResults } from './progress'
import { createStore } from './storage'
import type { GameModule } from './types'

/*
 * „Orașul în construcție”: fiecare joc terminat în săptămâna curentă ridică o clădire.
 * Când toate jocurile sunt terminate, copilul deschide cufărul și primește o clădire bonus.
 * Luni dimineața orașul se ia de la capăt (sau mai devreme, dacă învățătoarea îl resetează).
 */

interface CityState {
  /** Momentul în care învățătoarea a resetat orașul (0 = niciodată). */
  resetAt: number
  /** Momentul în care s-a deschis cufărul cu bonus. */
  bonusClaimedAt: number
}

const cityStore = createStore<CityState>('prichitech.city', (stored) => ({
  resetAt: 0,
  bonusClaimedAt: 0,
  ...(typeof stored === 'object' && stored !== null ? stored : {}),
}))

const WEEK_MS = 7 * 24 * 60 * 60 * 1000

/** Luni, ora 00:00, din săptămâna curentă. */
export function weekStart(now = new Date()) {
  const monday = new Date(now)
  monday.setHours(0, 0, 0, 0)
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  return monday.getTime()
}

export interface CityProgress {
  /** Id-urile jocurilor terminate în săptămâna curentă. */
  done: ReadonlySet<string>
  /** Toate jocurile sunt gata și cufărul încă nu a fost deschis. */
  bonusReady: boolean
  bonusClaimed: boolean
  /** Număr care se schimbă în fiecare săptămână, pentru a alege clădirea bonus. */
  week: number
  /** Clădiri ridicate (jocuri terminate + bonusul, dacă a fost deschis). */
  built: number
  /** Toate clădirile posibile (jocurile + bonusul). */
  total: number
  /** Primul joc neterminat, pentru butonul „Continuă”. */
  next: GameModule | null
}

export function useCity(games: readonly GameModule[]): CityProgress {
  const results = useResults()
  const city = cityStore.use()
  const since = Math.max(weekStart(), city.resetAt)

  const done = new Set(
    results.filter((result) => Date.parse(result.at) >= since).map((result) => result.gameId),
  )
  const doneCount = games.filter((game) => done.has(game.id)).length
  const bonusClaimed = city.bonusClaimedAt >= since

  return {
    done,
    bonusReady: games.length > 0 && doneCount === games.length && !bonusClaimed,
    bonusClaimed,
    week: Math.floor(weekStart() / WEEK_MS),
    built: doneCount + (bonusClaimed ? 1 : 0),
    total: games.length + 1,
    next: games.find((game) => !done.has(game.id)) ?? null,
  }
}

export function claimBonus() {
  cityStore.set((state) => ({ ...state, bonusClaimedAt: Date.now() }))
}

/** Învățătoarea poate porni orașul de la zero oricând (de exemplu, pentru o grupă nouă). */
export function resetCity() {
  cityStore.set({ resetAt: Date.now(), bonusClaimedAt: 0 })
}
