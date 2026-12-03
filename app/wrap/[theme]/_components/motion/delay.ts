// Entrance timing (#41): when each part of a slide starts, in ms after the
// slide arrives. Delays computed from the content (a word's index, a digit's
// column) go inline; fixed ones can use the `delay-in-<ms>` utility.

/** The content waits this long, so the colour wipe leads. */
export const START = 120

/** Between two words of a title. */
const WORD_STEP = 70

/** An `animation-delay` style for an entrance starting at `ms`. */
export function delay(ms: number): { animationDelay: string } {
  return { animationDelay: `${Math.round(ms)}ms` }
}

/** How many words a title shows (words are split on plain spaces only). */
function wordCount(text: string): number {
  return text.split(' ').length
}

/** When word `i` of a title starting at `at` starts. */
export function wordAt(at: number, i: number): number {
  return at + i * WORD_STEP
}

/** When a title starting at `at` has its last word on its way: what follows starts here. */
export function afterWords(text: string, at: number): number {
  return wordAt(at, wordCount(text) - 1) + 150
}
