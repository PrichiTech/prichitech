# Instrucțiuni pentru asistenți de cod

Proiect: **PrichiTech**, minijocuri de atenție și memorie pentru copii de 5–6 ani (clasa pregătitoare), pe tabletă.
Stack: React 19 + TypeScript + Vite, PWA. Fără backend; datele stau în localStorage.

## Limite stricte

1. Modifică **doar** fișierele din folderul modulului la care lucrezi: `src/games/<id>/` sau `src/panels/<id>/`.
2. **Nu modifica** `src/core/`, `src/ui/`, `src/styles/`, `package.json`, `vite.config.ts`, `tsconfig*.json`, `.github/`, `scripts/` și jocurile altor colegi.
3. Nu adăuga dependențe npm. Dacă e absolut nevoie, spune-i utilizatorului să ceară team lead-ului.
4. Un modul importă **doar** din: `react`, `@/core`, `@/ui` și fișiere relative din propriul folder. (Verificat de `npm run check:boundaries`.)
5. Stilurile se scriu în `*.module.css` din folderul modulului (CSS Modules), nu în fișiere CSS globale.

## Contractul unui joc

`src/games/<id>/index.ts` exportă `default` un `GameModule` (vezi `src/core/types.ts`):

```ts
const game: GameModule = {
  id: '<id>', // identic cu numele folderului
  title: 'Titlu', // pentru învățătoare
  icon: '🧦', // emoji
  color: '#ffd6a5', // culoarea plăcii de pe ecranul de start
  category: 'numere', // 'memorie' | 'atentie' | 'numere' | 'litere'
  instruction: 'Găsește perechea fiecărei șosete!', // rostită la început
  authors: ['username-github'],
  component: SocksGame,
}
export default game
```

Componenta primește `{ difficulty: 1 | 2 | 3, onFinish(result) }` și apelează `onFinish({ stars: 1 | 2 | 3, correct, mistakes })` **o singură dată**, la final. Rama aplicației e deja făcută și jocul nu o reimplementează: bara de sus (înapoi, titlu, progresul săptămânii, setări), banda cu instrucțiunea (text + 🔊), decorul, castorul, ecranul „Bravo!” cu stele și clădirea câștigată în oraș.

Din `@/core`: `playSound('tap' | 'success' | 'oops' | 'win')`, `speak(text)`, `useLater()` (în loc de `setTimeout`), `shuffle`, `pickRandom`, `randomInt`, tipuri.
Din `@/ui`: `CheckButton` (butonul „Verifică”), `TapHint` (mânuță „atinge aici”), `ProgressDots`, `StarsView`, `Mascot` (castorul), `IconButton`, `Confetti`; clase CSS globale `ui-card` (+ `ui-card--selected`, `ui-card--correct`, `ui-card--faded`), `ui-pop`, `ui-shake`, `ui-bounce`, `ui-float`.

## Tema „Orașul în construcție” și butonul „Verifică”

- Jocurile în care copilul **alege un răspuns** folosesc doi pași: atingerea doar **selectează** (`ui-card--selected`), iar `<CheckButton ready={selected !== null} onCheck={check} />` confirmă. Corect: `playSound('success')`, `ui-card--correct`. Greșit: `playSound('oops')`, `ui-shake`, selecția se șterge. Exemplu complet: `src/games/intrusul/`.
- Excepție: jocurile în care fiecare atingere este o mutare (cartonașele din „Perechi”, secvența din „Repetă după mine”) nu au „Verifică”.
- Cardurile de răspuns folosesc clasa `ui-card` (fundal crem, margine albă, umbră moale), ca să arate la fel în toate jocurile. Fundalul jocului rămâne transparent: decorul îl pune aplicația.

Exemple complete: `src/games/intrusul/` (cu Verifică), `src/games/perechi/`, `src/games/_template/`.

## Reguli de design pentru copii (obligatorii)

- **Copiii nu citesc.** În joc nu se pune text pentru copii; singurul text e instrucțiunea din bandă, pe care aplicația o și rostește (🔊). Restul: imagini, emoji, culori, animații.
- **Trebuie să se poată juca fără sunet** (în clasă sunt 20+ tablete). Instrucțiunea se arată vizual (`TapHint`, animații, exemplu); sunetul doar ajută.
- Ținte mari: minim ~120px. Doar atingere simplă; fără dublu-tap, apăsare lungă sau gesturi fine.
- Fără timer, fără „ai pierdut”, fără vieți. Greșeala = `playSound('oops')` + `ui-shake`, apoi copilul încearcă din nou.
- Fiecare atingere primește feedback imediat (selecție vizibilă, sunet scurt).
- Sesiune scurtă: 4–8 runde, 2–4 minute. Progresul se arată cu `ProgressDots`.
- Ecran landscape (tabletă orizontală). Testează la 1280×800.
- Conținut: numere doar până la 31, matematică doar par/impar, litere doar recunoaștere (litere mari de tipar).

## Înainte de a termina

Rulează `npm run check` și repară toate erorile. Testează jocul cu `npm run dev` la toate cele 3 dificultăți.
