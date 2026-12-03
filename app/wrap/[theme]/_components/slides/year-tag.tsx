// The year a slide of the first half tells about (#52): a small ink pill
// above a figure or a text, so the wrap reads as a timeline.
// Entrance (#41): it pops first, before the slide's own content.
import { delay, START } from '../motion/delay'

export function YearTag({ year }: { year: number }) {
  return (
    <p
      className="self-start rounded-full bg-ink px-4 py-1 text-lg font-bold text-on-ink tabular-nums motion-safe:animate-pop"
      style={delay(START - 80)}
    >
      {year}
    </p>
  )
}
