// A Mon musée card's two buttons: « Voir les étapes » (« Masquer » once
// open) and « Ne plus suivre ». From md (#133) they sit at the card's foot,
// apart, and « Ne plus suivre » is the round ink bookmark the wrap follows
// with (#127), its words kept for screen readers and the tooltip.
import { BookmarkMinus, ChevronDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type CardActionsProps = {
  open: boolean
  panelId: string
  onToggle: () => void
  onUnfollow: () => void
}

export function CardActions({ open, panelId, onToggle, onUnfollow }: CardActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 md:mt-auto md:flex-nowrap md:justify-between md:pt-1">
      <Button
        variant="secondary"
        size="sm"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <ChevronDown
          aria-hidden
          className={cn(
            'transition-transform duration-200 ease-ui motion-reduce:transition-none',
            open && 'rotate-180 duration-300',
          )}
        />
        {/* « Masquer » alone: both buttons stay on one line at 390 wide. */}
        {open ? 'Masquer' : 'Voir les étapes'}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        title="Ne plus suivre"
        onClick={onUnfollow}
        className="md:size-11 md:bg-ink md:px-0 md:text-on-ink md:hover:bg-ink/85 md:active:bg-ink/70"
      >
        <BookmarkMinus aria-hidden className="hidden md:block" />
        <span className="md:sr-only">Ne plus suivre</span>
      </Button>
    </div>
  )
}
