// A figure as an odometer (#41): « 35,5 % » → digit columns that roll, and
// the characters between them that stand. Each digit column is a strip of
// digits ending on the real one, so the strip at rest shows the final value;
// the roll only moves it (transform) from its first digit to its last.
//
//   rollParts('93 %') → [{ digit strip 0…9 }, { digit strip 0…9,0…3 }, { text ' %' }]
//
// The rightmost digit spins one more turn, like a meter. A year rolls from
// 2006, the museum's first year, never from 0000.

type RollPart =
  | { kind: 'text'; text: string }
  /** `column`: the how-many-th moving digit, for the stagger (0 for one that stands). */
  | { kind: 'digit'; strip: string[]; column: number }

const YEAR = /^(19|20)\d\d$/
const MUSEUM_START = '2006'

function strip(from: number, to: number, turns: number): string[] {
  const steps = ((to - from + 10) % 10) + 10 * turns
  return Array.from({ length: steps + 1 }, (_, i) => String((from + i) % 10))
}

export function rollParts(value: string): RollPart[] {
  const year = YEAR.test(value)
  const digits = [...value].filter((c) => /\d/.test(c)).length
  const parts: RollPart[] = []
  let seen = 0
  let moving = 0

  for (const char of value) {
    if (!/\d/.test(char)) {
      const last = parts.at(-1)
      if (last?.kind === 'text') last.text += char
      else parts.push({ kind: 'text', text: char })
      continue
    }
    const from = year ? Number(MUSEUM_START[seen]) : 0
    const turns = !year && seen === digits - 1 ? 1 : 0
    const digitStrip = strip(from, Number(char), turns)
    parts.push({ kind: 'digit', strip: digitStrip, column: digitStrip.length > 1 ? moving++ : 0 })
    seen += 1
  }
  return parts
}

/** Where a strip starts, as a translateY: its first digit in the window. */
export function rollFrom(length: number): string {
  return `${(((length - 1) / length) * 100).toFixed(3)}%`
}
