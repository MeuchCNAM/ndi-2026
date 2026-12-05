// The drawn axis of « Les prochaines étapes » (#133): the line, a year every
// 4 years, then each step's dot and label where place.ts put it. Rows above
// the axis stack upwards, rows below sit under the years. Positions are
// computed in px from the measured width, so they go in inline styles.
import type { Project } from '@/content/types'

import { Mark } from './mark'
import { place, rowCounts, spread } from './place'

type Step = { project: Project; next: Project['milestones'][number]; variants: string[] }

type AxisProps = {
  steps: readonly Step[]
  measured: { width: number; widths: number[][] }
  shows: (project: Project) => boolean
}

const FROM = 2026
const TO = 2046
const TICKS = [2026, 2030, 2034, 2038, 2042, 2046]

/** A label's height and the space between rows (h-8 and 4px). */
const ROW = 36
/** From the dot's centre to the first row under the years. */
const BELOW = 40

/** Where a date falls on the axis, from 0 to 1 (clamped: a step after 2046 sits at its end). */
function at(date: string): number {
  const day = new Date(`${date.slice(0, 10)}T00:00:00Z`)
  const start = Date.UTC(day.getUTCFullYear(), 0, 1)
  const years = day.getUTCFullYear() + (day.getTime() - start) / (365.25 * 86_400_000)
  return Math.min(Math.max((years - FROM) / (TO - FROM), 0), 1)
}

export function Axis({ steps, measured, shows }: AxisProps) {
  const { width } = measured
  const xs = spread(
    steps.map((s) => at(s.next.date) * width),
    width,
  )
  const marks = steps.map((s, i) => ({ x: xs[i], widths: measured.widths[i] ?? [0] }))
  const placed = place(marks, width)
  const { above, below } = rowCounts(placed)
  // The dot's centre, under the rows above it.
  const axisY = Math.max(above, 1) * ROW + 12
  const height = axisY + (below > 0 ? BELOW + below * ROW : 36)

  return (
    <div className="relative" style={{ height }}>
      <div className="absolute inset-x-0 h-1 rounded-full bg-ink" style={{ top: axisY - 2 }} />
      {placed.map((p, i) => {
        const k = Math.floor(p.row / 2)
        const top = p.row % 2 === 0 ? axisY - 12 - (k + 1) * ROW : axisY + BELOW + k * ROW
        return (
          <Mark
            key={steps[i].project.id}
            theme={steps[i].project.theme}
            label={steps[i].variants[p.variant]}
            x={marks[i].x}
            left={p.left}
            top={top}
            axisY={axisY}
            faded={!shows(steps[i].project)}
          />
        )
      })}
      {TICKS.map((year) => (
        <span
          key={year}
          className="absolute -translate-x-1/2 rounded-sm bg-paper px-1 text-sm font-bold text-muted-foreground"
          style={{ left: `${((year - FROM) / (TO - FROM)) * 100}%`, top: axisY + 12 }}
        >
          {year}
        </span>
      ))}
    </div>
  )
}
