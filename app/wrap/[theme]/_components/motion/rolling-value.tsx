// A figure that rolls to its value digit by digit (#41, `roll-digits.ts`).
// Screen readers and the slide's live region get only the final text (the
// `sr-only` twin): the strips of digits are `aria-hidden`. At rest, and under
// reduced motion, each strip shows its last digit: the real value.
import type { CSSProperties } from 'react'

import { cn } from '@/lib/utils'

import { delay } from './delay'
import { rollFrom, rollParts } from './roll-digits'

type RollingValueProps = {
  value: string
  /** When the roll starts, in ms after the slide arrives. */
  at?: number
  className?: string
  /** A smaller figure (not a figure slide's): a quicker roll. */
  small?: boolean
}

/** Columns start 60ms apart, left to right; the rightmost spins longest. */
const COLUMN_STEP = 60

export function RollingValue({ value, at = 0, className, small }: RollingValueProps) {
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex tabular-nums">
        {rollParts(value).map((part, i) => {
          // A text run, or a digit that doesn't move (a year's « 20 »): it stands.
          if (part.kind === 'text')
            // `pre`: a flex item would drop the space of « 22 Md$ ».
            return (
              <span key={i} className="whitespace-pre">
                {part.text}
              </span>
            )
          const final = part.strip.at(-1)
          if (part.strip.length === 1) return <span key={i}>{final}</span>
          const start = at + COLUMN_STEP * part.column
          return (
            <span key={i} className="relative inline-block overflow-hidden">
              <span className="invisible">{final}</span>
              <span
                className={cn(
                  'absolute inset-x-0 bottom-0 flex flex-col',
                  small ? 'motion-safe:animate-roll-sm' : 'motion-safe:animate-roll',
                )}
                style={
                  { '--roll-from': rollFrom(part.strip.length), ...delay(start) } as CSSProperties
                }
              >
                {part.strip.map((digit, n) => (
                  <span key={n}>{digit}</span>
                ))}
              </span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
