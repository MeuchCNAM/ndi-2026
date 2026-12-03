// How a huge value arrives (#50): a figure slide's figure, a year marker's
// year. Picked per slide by `pickMotion`; what follows it (the label, the
// line) starts at `HUGE[entrance].labelAt` in the style `.label`.
//   roll      it pops and rolls digit by digit (#41); what follows rises
//   drop      it falls from half its height and bounces twice; what follows rises
//   stamp     it lands from nearly twice its size; what follows slides in
//   assemble  its characters fly in from the sides; what follows is written on
import { Assemble } from './assemble'
import { START } from './delay'
import { RollingValue } from './rolling-value'
import type { HUGE_ENTRANCES } from './variants'

type Entrance = (typeof HUGE_ENTRANCES)[number]

type Steps = { value: string; valueAt: number; label: string; labelAt: number }

/**
 * The value's own animation and when it starts, after `START`; what follows
 * it, and when. The drop waits for the wipe to be well across, or it would
 * fall over the previous slide's colour.
 */
export const HUGE: Record<Entrance, Steps> = {
  roll: {
    value: 'motion-safe:animate-pop',
    valueAt: 0,
    label: 'motion-safe:animate-rise',
    labelAt: 550,
  },
  drop: {
    value: 'motion-safe:animate-drop',
    valueAt: 180,
    label: 'motion-safe:animate-rise',
    labelAt: 600,
  },
  stamp: {
    value: 'motion-safe:animate-slam',
    valueAt: 0,
    label: 'motion-safe:animate-fly',
    labelAt: 380,
  },
  assemble: { value: '', valueAt: 0, label: 'motion-safe:animate-reveal', labelAt: 500 },
}

/** The value itself: rolling digits, flying characters, or plain text that moves whole. */
export function HugeValue({ value, entrance }: { value: string; entrance: Entrance }) {
  if (entrance === 'roll') return <RollingValue value={value} at={START} />
  if (entrance === 'assemble') return <Assemble value={value} at={START} />
  return value
}
