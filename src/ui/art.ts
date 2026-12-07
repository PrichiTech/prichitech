/*
 * Ilustrațiile pictate (PNG/WebP) din `src/ui/art/`.
 * Dacă o imagine există, aplicația o folosește; dacă lipsește, rămâne desenul SVG din cod.
 * Lista cu numele și descrierea fiecărei imagini e în `src/ui/art/README.md`.
 */
const files = import.meta.glob<string>('./art/*.{png,webp,jpg}', {
  eager: true,
  import: 'default',
})

/** Adresa imaginii `src/ui/art/<name>.png|webp|jpg`, sau `undefined` dacă nu există. */
export function artUrl(name: string): string | undefined {
  return files[`./art/${name}.png`] ?? files[`./art/${name}.webp`] ?? files[`./art/${name}.jpg`]
}
