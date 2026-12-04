// Série's week, from `md` (#131): seven dots, Monday first. A visited day is
// a full ink dot, a missed one a dashed ring, a day still to come a faint
// dashed ring. Screen readers get the count in words instead.
import { cn } from '@/lib/utils'

import type { DayMark } from './week'

const LOOK: Record<DayMark, string> = {
  visited: 'bg-current',
  missed: 'border-2 border-dashed border-current',
  future: 'border-2 border-dashed border-current opacity-50',
}

const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']

export function WeekDots({ marks, className }: { marks: DayMark[]; className?: string }) {
  const visited = marks.filter((m) => m === 'visited').length
  return (
    <div className={className}>
      <p className="sr-only">
        {visited} {visited > 1 ? 'jours' : 'jour'} sur 7 cette semaine
      </p>
      <div aria-hidden className="flex gap-1.5 lg:gap-2">
        {marks.map((mark, i) => (
          <span key={DAYS[i]} className={cn('size-6 rounded-full lg:size-7', LOOK[mark])} />
        ))}
      </div>
    </div>
  )
}
