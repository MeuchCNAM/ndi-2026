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
 * whichever costs less (`place`); the full wording wins a tie. A stem to
 * a far row never runs through a nearer row's label, and dots on one date
 * fan out (`spread`) so none hides another.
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
/** How close a stem may pass by a label of a nearer row. */
const STEM = 4
/** Between two dots on the same date. */
const SPREAD = 14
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

type Span = { row: number; left: number; right: number; x: number }

/** Rows on the same side of the axis, the first nearer it than the second. */
const nearer = (a: number, b: number) => a % 2 === b % 2 && a < b

/** A stem from a dot to a far row must not run through a label of a nearer row. */
function crosses(spans: readonly Span[], row: number, left: number, right: number, x: number) {
  return spans.some(
    (s) =>
      (nearer(s.row, row) && x >= s.left - STEM && x <= s.right + STEM) ||
      (nearer(row, s.row) && s.x >= left - STEM && s.x <= right + STEM),
  )
}

/** Each label at its wording in `levels` (or its shortest), in at most `rows` rows; null if one won't fit. */
function within(
  marks: readonly Mark[],
  width: number,
  levels: readonly number[],
  rows: number,
  stems = true,
) {
  const order = marks.map((m, i) => i).toSorted((a, b) => marks[a].x - marks[b].x)
  const rowEnds: number[] = Array.from({ length: rows }, () => -Infinity)
  const spans: Span[] = []
  const placed: Placed[] = Array.from({ length: marks.length })
  for (const i of order) {
    const { x } = marks[i]
    const variant = Math.min(levels[i], marks[i].widths.length - 1)
    const w = marks[i].widths[variant]
    const row = rowEnds.findIndex((end, r) => {
      const left = fit(x, w, end, width)
      return left !== null && !(stems && crosses(spans, r, left, left + w, x))
    })
    if (row === -1) return null
    const left = fit(x, w, rowEnds[row], width) ?? 0
    rowEnds[row] = left + w
    spans.push({ row, left, right: left + w, x })
    placed[i] = { row, variant, left }
  }
  return placed
}

/**
 * Dots on one date would hide each other: each group of equal positions
 * fans out, `SPREAD` px apart, centred on the date and kept on the axis.
 */
export function spread(xs: readonly number[], width: number): number[] {
  const groups = new Map<number, number[]>()
  xs.forEach((x, i) => groups.set(Math.round(x), [...(groups.get(Math.round(x)) ?? []), i]))
  const out = [...xs]
  for (const ids of groups.values()) {
    const span = (ids.length - 1) * SPREAD
    const start = xs[ids[0]] - span / 2
    const from = Math.min(Math.max(start, 0), Math.max(width - span, 0))
    ids.forEach((id, k) => (out[id] = from + k * SPREAD))
  }
  return out
}

/**
 * Gives back their longer wording to the labels that have room for it, left
 * to right, within the same rows: a lone label keeps its date when a crowded
 * corner of the axis had every label shortened.
 */
function relax(
  marks: readonly Mark[],
  width: number,
  placed: Placed[],
  rows: number,
  stems: boolean,
): Placed[] {
  const levels = placed.map((p) => p.variant)
  let best = placed
  const order = marks.map((m, i) => i).toSorted((a, b) => marks[a].x - marks[b].x)
  for (const i of order) {
    for (let level = 0; level < levels[i]; level++) {
      const tried = within(marks, width, levels.with(i, level), rows, stems)
      if (!tried) continue
      levels[i] = level
      best = tried
      break
    }
  }
  return best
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
  // Dots so close that labels cover them on both sides leave no row whose
  // stem is clear: then stems may pass behind labels (they are drawn under).
  for (const stems of [true, false]) {
    for (const { rows, level } of tries) {
      const placed = within(marks, width, Array(marks.length).fill(level), rows, stems)
      if (placed) return relax(marks, width, placed, rows, stems)
    }
    // Crowded past that: as many rows as it takes, at the shortest wording.
    for (let rows = MAX_ROWS + 1; rows <= marks.length * 2; rows++) {
      const placed = within(marks, width, Array(marks.length).fill(levels - 1), rows, stems)
      if (placed) return placed
    }
  }
  // A label wider than the whole axis: one row each, from the left edge.
  return marks.map((m, row) => ({ row, variant: m.widths.length - 1, left: 0 }))
}

/** How many rows go above the axis and below it. */
export function rowCounts(placed: readonly Placed[]) {
  const rows = placed.reduce((n, p) => Math.max(n, p.row + 1), 0)
  return { above: Math.ceil(rows / 2), below: Math.floor(rows / 2) }
}
