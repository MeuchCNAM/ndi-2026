'use client'
// The streak: records today's visit once home is open, then shows the run
// of consecutive days (« 🔥 3 jours »). Hidden at 0: nothing to show yet.
import { useEffect } from 'react'

import { Chip } from '@/components/ui/chip'
import { useStore } from '@/hooks/use-store'

export function Streak() {
  const { streak, recordVisit } = useStore()

  useEffect(() => {
    recordVisit()
  }, [recordVisit])

  if (streak === 0) return null
  return (
    <Chip
      variant="solid"
      data-testid="streak"
      className="mt-1 shrink-0 bg-coral text-base text-coral-foreground motion-safe:animate-bounce-in"
    >
      <span aria-hidden>🔥</span>
      <span className="sr-only">Série&nbsp;:</span>
      {streak} {streak === 1 ? 'jour' : 'jours'}
    </Chip>
  )
}
