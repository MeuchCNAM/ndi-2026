// Three mini slides fanned out in the wrap of the day's block, from `md`
// (#131): a glimpse of the player, each with its progress strip on top and a
// value from the wrap at the bottom (see ./glimpse). Decorative: the block's
// own text says what the wrap is.
import { cn } from '@/lib/utils'

const LOOKS = [
  'bg-pop text-pop-foreground -rotate-6',
  'bg-blue text-blue-foreground',
  'bg-ink text-on-ink rotate-5',
]

export function MiniSlides({ values, className }: { values: string[]; className?: string }) {
  return (
    <div aria-hidden className={cn('items-end gap-2', className)}>
      {values.map((value, i) => (
        <div
          key={LOOKS[i]}
          className={cn(
            'flex h-33 w-19 flex-col justify-between rounded-lg border-2 border-ink px-1.5 pt-2.25 pb-2.75 lg:h-37 lg:w-22 lg:px-2.5 lg:pt-2.5 lg:pb-3',
            LOOKS[i],
          )}
        >
          <span className="flex gap-0.75">
            {values.map((_, j) => (
              <span
                key={LOOKS[j]}
                className={cn('h-0.75 flex-1 rounded-full bg-current', j > i && 'opacity-35')}
              />
            ))}
          </span>
          <span className="font-heading text-lg/none font-black whitespace-nowrap lg:text-xl">
            {value}
          </span>
        </div>
      ))}
    </div>
  )
}
