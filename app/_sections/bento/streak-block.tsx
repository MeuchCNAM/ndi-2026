'use client'
// Série: records today's visit once home is open (D-009), then shows the run
// of consecutive days, huge. Not a link: there is nowhere to go. Until the
// store is ready, only its label: the figure depends on the saved visits.
import { useEffect } from 'react'

import { useStore } from '@/hooks/use-store'
import { plural } from '@/lib/plural'
import { cn } from '@/lib/utils'

import { BLOCK, CAPTION, FIGURE, LABEL, SMALL } from './block'

export function StreakBlock() {
  const { streak, ready, recordVisit } = useStore()

  useEffect(() => {
    recordVisit()
  }, [recordVisit])

  return (
    <section
      aria-labelledby="streak-title"
      data-testid="streak"
      className={cn(BLOCK, SMALL, 'bg-coral text-coral-foreground')}
    >
      <h2 id="streak-title" className={LABEL}>
        Série
      </h2>
      {!ready ? null : streak > 0 ? (
        <>
          <p className={FIGURE}>{streak}</p>
          <p className={CAPTION}>{plural(streak, 'jour d’affilée', 'jours d’affilée')}</p>
        </>
      ) : (
        // Only until today's visit is saved, or if it can't be.
        <p className="mt-auto text-base/snug font-semibold">Ta série commence aujourd’hui.</p>
      )}
    </section>
  )
}
