'use client'
// Série: records today's visit once home is open (D-009), then shows the run
// of consecutive days, huge. Not a link: there is nowhere to go. Until the
// store is ready, only its label: the figure depends on the saved visits.
// From `md` (#131) the figure and its caption share a line, and the week's
// seven dots sit under them.
import { useEffect } from 'react'

import { useStore } from '@/hooks/use-store'
import { useToday } from '@/hooks/use-today'
import { plural } from '@/lib/plural'
import { cn } from '@/lib/utils'

import { BLOCK, CAPTION, FIGURE, LABEL, ROW, SMALL, WIDE } from './block'
import { weekMarks } from './week'
import { WeekDots } from './week-dots'

export function StreakBlock() {
  const { state, streak, ready, recordVisit } = useStore()
  const today = useToday()

  useEffect(() => {
    recordVisit()
  }, [recordVisit])

  return (
    <section
      aria-labelledby="streak-title"
      data-testid="streak"
      className={cn(BLOCK, SMALL, WIDE, 'bg-coral text-coral-foreground')}
    >
      <h2 id="streak-title" className={LABEL}>
        Série
      </h2>
      {!ready ? null : streak > 0 ? (
        <div className={ROW}>
          <p className={FIGURE}>{streak}</p>
          <p className={CAPTION}>{plural(streak, 'jour d’affilée', 'jours d’affilée')}</p>
        </div>
      ) : (
        // Only until today's visit is saved, or if it can't be.
        <p className="mt-auto text-base/snug font-semibold md:mt-0">
          Ta série commence aujourd’hui.
        </p>
      )}
      {ready && today ? (
        <WeekDots marks={weekMarks(state.visits, today)} className="hidden md:block" />
      ) : null}
    </section>
  )
}
