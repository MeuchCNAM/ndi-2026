// Where the visitor is in the two steps of first launch (#82): two pills, the
// current one long and inked. The words are for screen readers; the pills
// are the picture.
import { cn } from '@/lib/utils'

const STEPS = [1, 2] as const

export function StepMark({ step, className }: { step: 1 | 2; className?: string }) {
  return (
    <p className={cn('flex items-center gap-1.5', className)}>
      <span className="sr-only">
        Étape {step} sur {STEPS.length}
      </span>
      {STEPS.map((n) => (
        <span
          key={n}
          aria-hidden
          className={cn('h-2.5 rounded-full', n === step ? 'w-7 bg-ink' : 'w-2.5 bg-line')}
        />
      ))}
    </p>
  )
}
