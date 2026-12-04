// One theme of the chooser on a tablet or a desktop (#130): a block of the
// theme's colour with its name and the first project its wrap follows, so
// the choice says what it brings. Chosen, it takes an ink border and an ink
// disc with a tick; not chosen, it keeps its colour and wears a paper « + »
// disc. A row on a tablet (disc on the right), a tall tile on a desktop
// (disc on top). The phone keeps its chips (ThemeToggle).
import { Check, Plus } from 'lucide-react'

import { getWrap } from '@/content'
import type { Theme } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

type ThemeTileProps = {
  theme: Theme
  pressed: boolean
  onToggle: (id: Theme['id']) => void
  className?: string
}

export function ThemeTile({ theme, pressed, onToggle, className }: ThemeTileProps) {
  // From content/ (D-010): a theme whose wrap isn't written yet shows its name alone.
  const firstProject = getWrap(theme.id)?.projects[0]?.name
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onToggle(theme.id)}
      className={cn(
        // The border is always there (transparent when not chosen) so choosing never shifts the text.
        'h-32 w-full min-w-0 tap items-center gap-4 rounded-card border-3 px-5 py-4 text-left focus-ring @4xl:h-53 @4xl:flex-col-reverse @4xl:items-stretch @4xl:justify-between @4xl:p-4',
        themeColors[theme.id].block,
        pressed ? 'border-ink' : 'border-transparent',
        className,
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1.5 @4xl:flex-none">
        <span className="font-heading text-3xl/none font-black tracking-tight wrap-break-word hyphens-auto @4xl:text-2xl/none">
          {theme.name}
        </span>
        {firstProject ? <span className="text-sm/snug font-semibold">{firstProject}</span> : null}
      </span>
      <span
        aria-hidden
        className={cn(
          'flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-ink @4xl:size-9 @4xl:self-end',
          pressed ? 'bg-ink text-on-ink' : 'bg-paper text-ink',
        )}
      >
        {pressed ? (
          <Check className="size-4.5 @4xl:size-4" strokeWidth={3.5} />
        ) : (
          <Plus className="size-4.5 @4xl:size-4" strokeWidth={3} />
        )}
      </span>
    </button>
  )
}
