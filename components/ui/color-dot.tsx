// A small round dot of colour (cute-alism, D-011): marks a theme next to its
// name, or decorates. The colour is a background token passed as a class
// (`className="bg-theme-oceans"`); it defaults to the current text colour.
// Decorative: the text next to it carries the meaning.
import { cn } from '@/lib/utils'

export function ColorDot({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden
      data-slot="color-dot"
      className={cn('inline-block size-3 shrink-0 rounded-full bg-current', className)}
      {...props}
    />
  )
}
