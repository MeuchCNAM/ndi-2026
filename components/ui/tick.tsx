// A small round tick (cute-alism, D-011): a chosen theme, a saved project, a
// step done. An ink disc on the ground and on every colour block alike
// (D-015: a `pop` one would vanish on the pastels). With a `label` it is announced
// ("Choisi"); without one it is decorative and the text next to it speaks.
import { Check } from 'lucide-react'

import { cn } from '@/lib/utils'

type TickProps = React.ComponentProps<'span'> & { label?: string }

export function Tick({ className, label, ...props }: TickProps) {
  return (
    <span
      data-slot="tick"
      aria-hidden={label ? undefined : true}
      className={cn(
        'inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-on-ink',
        className,
      )}
      {...props}
    >
      <Check className="size-4" strokeWidth={3.5} aria-hidden />
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  )
}
