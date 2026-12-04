// The stage's two arrows against the card, from `md` (#106, #132): back on
// paper, on in ink. For the pointer only: the keyboard and screen readers
// have the card's tap-zone buttons and the arrow keys, so these stay out of
// the tab order and the accessibility tree.
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'

type StageArrowProps = { side: 'previous' | 'next'; disabled: boolean; onClick: () => void }

export function StageArrow({ side, disabled, onClick }: StageArrowProps) {
  const Icon = side === 'previous' ? ChevronLeft : ChevronRight
  return (
    <Button
      variant={side === 'previous' ? 'secondary' : 'ink'}
      size="icon-lg"
      aria-hidden
      tabIndex={-1}
      disabled={disabled}
      onClick={onClick}
      // Never takes the focus from where the keyboard left it.
      onMouseDown={(event) => event.preventDefault()}
      className="hidden border-ink md:inline-flex"
    >
      <Icon aria-hidden strokeWidth={3} />
    </Button>
  )
}
