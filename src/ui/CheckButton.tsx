import { playSound } from '@/core'

interface Props {
  /** Butonul e estompat cât timp copilul nu a ales nimic. */
  ready: boolean
  onCheck: () => void
}

/**
 * Butonul „Verifică”: copilul alege întâi un răspuns (care se evidențiază), apoi îl confirmă aici.
 * Așa o atingere din greșeală nu contează ca greșeală.
 *
 *   <CheckButton ready={selected !== null} onCheck={check} />
 */
export function CheckButton({ ready, onCheck }: Props) {
  return (
    <button
      type="button"
      className={`ui-check${ready ? ' ui-check--ready' : ''}`}
      aria-label="Verifică"
      aria-disabled={!ready}
      onClick={() => {
        if (!ready) {
          playSound('oops')
          return
        }
        playSound('tap')
        onCheck()
      }}
    >
      <span className="ui-check-label">Verifică</span>
      <span className="ui-check-icon" aria-hidden>
        ✔
      </span>
    </button>
  )
}
