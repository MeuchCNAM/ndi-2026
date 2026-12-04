'use client'
// What « Ne plus suivre » leaves in the card's place: what happened, and
// « Annuler » (the list takes the bar away after a few seconds). Focus moves
// to « Annuler », since the button that had it is gone; the sentence is its
// description, so a screen reader hears both. In the grid (md, #133) it
// fills the card's cell: the sentence, then « Annuler » under it.
import { Undo2 } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'

import { Button } from '@/components/ui/button'

type UndoBarProps = { name: string; onUndo: () => void }

export function UndoBar({ name, onUndo }: UndoBarProps) {
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()
  useEffect(() => button.current?.focus(), [name])

  return (
    // On the ink, the ring turns to the light ink, or it would vanish.
    <div
      data-undo
      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-card bg-ink py-3 pr-3 pl-5 text-on-ink [--ring:var(--on-ink)] md:flex-col md:flex-nowrap md:items-start md:justify-center md:gap-4 md:p-5"
    >
      <p id={id} className="min-w-0 flex-1 text-base/snug font-semibold md:flex-none">
        Tu ne suis plus «&nbsp;{name}&nbsp;».
      </p>
      <Button ref={button} aria-describedby={id} variant="secondary" size="sm" onClick={onUndo}>
        <Undo2 aria-hidden />
        Annuler
      </Button>
    </div>
  )
}
