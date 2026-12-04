/*
 * Where the timeline's labels go (#133), so that they never overlap. Pure:
 * the caller measures each label's variants in the browser and passes the
 * axis width; this decides the row and the left edge of every label.
 *
 *   place(marks, width)  → [{ row, variant, left }] in the order given
 *
 * Rows alternate around the axis: 0 just above it, 1 just below, 2 above
 * row 0, 3 below row 1… Each label sits over its dot (centred when it can),
 * in the first row where it fits. When the labels don't all fit in the
 * design's two rows, a third row or a shorter wording for every label,
 * whichever costs less (`place`); the full wording wins a tie.
 */

export type Mark = {
  /** The dot, in px from the axis's left end. */
  x: number
  /** Each variant's width in px, longest first; at least one. */
  widths: readonly number[]
}

type Placed = { row: number; variant: number; left: number }

/** Space between two labels of a row. */
const GAP = 8
/** How far a label's edge stays from its dot, so the dot reads as its own. */
const REACH = 12
/** The design's rows, one above the axis and one below. */
const PREFERRED_ROWS = 2
/** Past this, labels take their shortest wording before more rows open. */
const MAX_ROWS = 4

function fit(x: number, w: number, rowEnd: number, width: number): number | null {
  const centred = Math.min(Math.max(x - w / 2, 0), Math.max(width - w, 0))
  const left = Math.max(centred, rowEnd === -Infinity ? 0 : rowEnd + GAP)
  if (left + w > width) return null
  // The label must still cover its dot.
  if (left > Math.max(x - REACH, 0)) return null
  return left
}

/** Every label at wording `level` (or its shortest), in at most `rows` rows; null if one won't fit. */
function within(marks: readonly Mark[], width: number, level: number, rows: number) {
  const order = marks.map((m, i) => i).toSorted((a, b) => marks[a].x - marks[b].x)
  const rowEnds: number[] = Array.from({ length: rows }, () => -Infinity)
  const placed: Placed[] = Array.from({ length: marks.length })
  for (const i of order) {
    const variant = Math.min(level, marks[i].widths.length - 1)
    const w = marks[i].widths[variant]
    const row = rowEnds.findIndex((end) => fit(marks[i].x, w, end, width) !== null)
    if (row === -1) return null
    const left = fit(marks[i].x, w, rowEnds[row], width) ?? 0
    rowEnds[row] = left + w
    placed[i] = { row, variant, left }
  }
  return placed
}

export function place(marks: readonly Mark[], width: number): Placed[] {
  const levels = Math.max(1, ...marks.map((m) => m.widths.length))
  // Cheapest first: each row past two costs as much as one step shorter,
  // and on a tie the longer wording wins (a label you can read beats a row saved).
  const tries: { rows: number; level: number }[] = []
  for (let rows = PREFERRED_ROWS; rows <= MAX_ROWS; rows++) {
    for (let level = 0; level < levels; level++) tries.push({ rows, level })
  }
  tries.sort((a, b) => a.rows + a.level - (b.rows + b.level) || a.level - b.level)
  for (const { rows, level } of tries) {
    const placed = within(marks, width, level, rows)
    if (placed) return placed
  }
  // Crowded past that: as many rows as it takes, at the shortest wording.
  for (let rows = MAX_ROWS + 1; rows <= marks.length; rows++) {
    const placed = within(marks, width, levels - 1, rows)
    if (placed) return placed
  }
  // A label wider than the whole axis: one row each, from the left edge.
  return marks.map((m, row) => ({ row, variant: m.widths.length - 1, left: 0 }))
}

/** How many rows go above the axis and below it. */
export function rowCounts(placed: readonly Placed[]) {
  const rows = placed.reduce((n, p) => Math.max(n, p.row + 1), 0)
  return { above: Math.ceil(rows / 2), below: Math.floor(rows / 2) }
}
