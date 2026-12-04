// The filter pills above Mon musée's grid, from md (#133): « Tous · 4 »,
// « Nouvelles étapes · 2 », then each followed theme with its colour dot.
// Toggle buttons (`aria-pressed`): the pressed one is the ink pill.
import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

import type { FilterOption } from './use-filter'

type FiltersProps = { options: readonly FilterOption[]; controls: string }

export function Filters({ options, controls }: FiltersProps) {
  // One project: nothing to filter.
  if ((options[0]?.count ?? 0) < 2) return null
  return (
    <fieldset className="hidden min-w-0 flex-wrap gap-2 md:flex">
      <legend className="sr-only">Filtrer les projets</legend>
      {options.map((o) => (
        <Chip key={o.key} asChild variant={o.pressed ? 'solid' : 'outline'}>
          <button
            type="button"
            aria-pressed={o.pressed}
            aria-controls={controls}
            onClick={o.choose}
            className={cn(
              // Not `transition-colors`: it would ease the focus ring in too.
              'h-11 tap px-4.5 text-base transition-[color,background-color,border-color]',
              // Theme pills take a softer outline than « Tous » and « Nouvelles étapes ».
              o.pressed
                ? 'border-ink bg-ink font-bold text-on-ink'
                : o.theme
                  ? 'border-muted-foreground'
                  : 'border-ink font-bold',
            )}
          >
            {o.theme ? (
              <ColorDot className={cn('border-2 border-ink', themeColors[o.theme].dot)} />
            ) : null}
            {o.label} · {o.count}
          </button>
        </Chip>
      ))}
    </fieldset>
  )
}
