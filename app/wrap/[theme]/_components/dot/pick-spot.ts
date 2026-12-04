// Where the slide's ink dot may sit (#147): the first height, of those it may
// take, where it keeps clear of every line of text and every box of the slide.
// Framework-free, so the choice is unit-tested without a browser.

/** A box in the card's own pixels: `left`, `top`, `right`, `bottom`. */
export type Box = { left: number; top: number; right: number; bottom: number }

/** The gap the dot keeps from anything drawn on the slide, in px. */
export const CLEARANCE = 16

/** The shortest distance between two boxes; 0 when they touch or overlap. */
export function gap(a: Box, b: Box): number {
  const dx = Math.max(b.left - a.right, a.left - b.right, 0)
  const dy = Math.max(b.top - a.bottom, a.top - b.bottom, 0)
  return Math.hypot(dx, dy)
}

type Pick = {
  /** The dot's box at a height of 0, in the card's pixels. */
  dot: Box
  /** The card's height, in px. */
  height: number
  /** The heights it may take, as fractions of the card's, in order of preference. */
  spots: readonly number[]
  /** What is drawn on the slide: lines of text, boxes, pictures, controls. */
  taken: readonly Box[]
}

/** The first spot clear of everything, or null: then the slide has no dot. */
export function pickSpot({ dot, height, spots, taken }: Pick): number | null {
  for (const spot of spots) {
    const top = spot * height - (dot.bottom - dot.top) / 2
    const at = { ...dot, top: dot.top + top, bottom: dot.bottom + top }
    if (taken.every((box) => gap(at, box) >= CLEARANCE)) return spot
  }
  return null
}
