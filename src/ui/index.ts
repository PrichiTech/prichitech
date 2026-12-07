/**
 * Componentele comune, folosite de toate jocurile ca aplicația să arate unitar.
 * Clase CSS utile (din ui.css):
 *   - animații: `ui-pop`, `ui-shake`, `ui-bounce`, `ui-float`
 *   - carduri de răspuns: `ui-card`, plus `ui-card--selected`, `ui-card--correct`, `ui-card--faded`
 */
export {
  BONUS_BUILDINGS,
  BuildingArt,
  ConstructionSite,
  GAME_BUILDINGS,
  TreasureChest,
  type Building,
} from './Buildings'
export { CheckButton } from './CheckButton'
export { Confetti } from './Confetti'
export { IconButton } from './IconButton'
export { Mascot, type MascotMood } from './Mascot'
export { ProgressDots } from './ProgressDots'
export { Scene } from './Scene'
export { StarsView } from './StarsView'
export { TapHint } from './TapHint'
