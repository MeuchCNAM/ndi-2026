// Where the slide's ink dot may sit (#147): the first height, of those it may
// take, where it keeps clear of every line of text and every box of the slide.
// Framework-free, so the choice is unit-tested without a browser.

/** A box in the card's own pixels: `left`, `top`, `right`, `bottom`. */
export type Box = { left: number; top: number; right: number; bottom: number }

/** The gap the dot keeps above and below anything drawn on the slide, in px. */
export const CLEARANCE = 16

/** On the same row, more: closer, it reads as a full stop after the line. */
export const ROW_CLEARANCE = 40

/** Whether the dot at `dot` keeps clear of `box`: below or above it, or far beside it. */
export function clear(dot: Box, box: Box): boolean {
  const dx = Math.max(box.left - dot.right, dot.left - box.right, 0)
  const dy = Math.max(box.top - dot.bottom, dot.top - box.bottom, 0)
  return dy >= CLEARANCE || dx >= ROW_CLEARANCE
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
    if (taken.every((box) => clear(at, box))) return spot
  }
  return null
}
