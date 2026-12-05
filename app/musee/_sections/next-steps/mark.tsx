// One step on the axis (#133): its dot in the theme's colour, a thin stem
// from the dot to its label, and the label itself, a pill of the same colour.
// Labels and dots sit above every stem: a stem from a far row passes behind
// the labels of the rows it crosses. A step the list's filter hides fades
// (#167): its dot and label fade over an opaque paper disc, so no stem or
// axis shows through them, and the shown labels sit above the faded ones.
import type { ThemeId } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

/** The label's look, shared with the ruler that measures it (index.tsx). */
export const LABEL =
  'inline-flex h-8 items-center rounded-full border-2 border-ink px-3 text-sm font-bold whitespace-nowrap'

/** The label's height (h-8). */
const HEIGHT = 32

type MarkProps = {
  theme: ThemeId
  label: string
  /** The dot's centre and the label's box, in px. */
  x: number
  left: number
  top: number
  axisY: number
  /** Hidden by the list's filter. */
  faded: boolean
}

const FADE = 'transition-opacity duration-200 motion-reduce:transition-none'

export function Mark({ theme, label, x, left, top, axisY, faded }: MarkProps) {
  const colors = themeColors[theme]
  const stemTop = top < axisY ? top + HEIGHT : axisY
  const stemBottom = top < axisY ? axisY : top
  return (
    <>
      <span
        className={cn('absolute w-0.5 -translate-x-1/2 bg-ink', FADE, faded && 'opacity-20')}
        style={{ left: x, top: stemTop, height: stemBottom - stemTop }}
      />
      <span
        className={cn(
          'absolute size-4 -translate-1/2 rounded-full bg-paper',
          faded ? 'z-10' : 'z-20',
        )}
        style={{ left: x, top: axisY }}
      >
        <span
          className={cn(
            'block size-full rounded-full border-2 border-ink',
            colors.dot,
            FADE,
            faded && 'opacity-30',
          )}
        />
      </span>
      <span
        className={cn('absolute rounded-full bg-paper', faded ? 'z-10' : 'z-20')}
        style={{ left, top }}
      >
        <span className={cn(LABEL, colors.block, FADE, faded && 'opacity-30')}>{label}</span>
      </span>
    </>
  )
}
