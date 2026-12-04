// A photograph's credit (D-017) in small print on the card's colour, never on
// the photo. It links to the file's page, where its licence stands (CC BY
// asks for it). Under the photo on a phone; at the card's foot from md
// (#133), so every card of a grid row starts its chip at the same height.
import type { Project } from '@/content/types'
import { cn } from '@/lib/utils'

type CardCreditProps = { image: NonNullable<Project['image']>; className?: string }

export function CardCredit({ image, className }: CardCreditProps) {
  return (
    <a
      href={image.sourceUrl}
      target="_blank"
      rel="noopener"
      className={cn(
        'inline-flex min-h-11 tap items-center self-start rounded-sm text-sm focus-ring',
        className,
      )}
    >
      <span>
        Photo&nbsp;: {image.credit}, <span className="link-line">{image.licence}</span>
        <span className="sr-only"> (nouvel onglet)</span>
      </span>
    </a>
  )
}
