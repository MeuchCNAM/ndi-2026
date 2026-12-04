// One theme of the chooser: a big chip that toggles (aria-pressed). Chosen,
// it fills with the theme's colour and wears a tick; not chosen, it stays on
// the raised surface with the colour as a dot, so the two states differ by far
// more than a tick.
import { Chip } from '@/components/ui/chip'
import { Tick } from '@/components/ui/tick'
import type { Theme } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

type ThemeToggleProps = {
  theme: Theme
  pressed: boolean
  onToggle: (id: Theme['id']) => void
  className?: string
}

export function ThemeToggle({ theme, pressed, onToggle, className }: ThemeToggleProps) {
  const colors = themeColors[theme.id]
  return (
    <Chip
      asChild
      variant={pressed ? 'solid' : 'outline'}
      className={cn(
        // A pill like every control; `tap` steps on hover and sinks on press
        // (D-014), and the border brightens, which is what reduced motion keeps.
        // The transition list replaces the Chip's colours-only one.
        'relative min-h-14 w-full tap gap-2 py-2 pr-2 pl-1.5 text-base whitespace-normal transition-[transform,background-color,border-color,color] [@media(max-height:760px)]:min-h-12 [@media(min-height:800px)]:min-h-16',
        pressed
          ? colors.block
          : 'border-border bg-card text-card-foreground hover:border-muted-foreground active:border-foreground',
        className,
      )}
    >
      <button type="button" aria-pressed={pressed} onClick={() => onToggle(theme.id)}>
        <span
          aria-hidden
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-full text-lg',
            pressed ? 'bg-paper/50' : colors.dot,
          )}
        >
          {theme.emoji}
        </span>
        <span className="min-w-0 text-left leading-tight hyphens-auto">{theme.name}</span>
        {pressed ? (
          <Tick className="absolute -top-2 -right-1 size-7 border-2 border-on-ink motion-safe:animate-bounce-in" />
        ) : null}
      </button>
    </Chip>
  )
}
