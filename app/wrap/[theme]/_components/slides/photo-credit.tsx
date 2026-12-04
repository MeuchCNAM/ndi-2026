// « Photo : author, licence » (D-017), linked to the file's page, where its
// licence stands (CC BY asks for it): on the photo slide and in the
// « En savoir plus » panel (#6).
import type { CSSProperties } from 'react'

import type { Image } from '@/content/types'
import { cn } from '@/lib/utils'

type PhotoCreditProps = { image: Image; className?: string; style?: CSSProperties }

export function PhotoCredit({ image, className, style }: PhotoCreditProps) {
  return (
    <a
      href={image.sourceUrl}
      target="_blank"
      rel="noopener"
      className={cn(
        'inline-flex min-h-11 tap items-center self-start rounded-sm text-sm focus-ring',
        className,
      )}
      style={style}
    >
      <span>
        Photo&nbsp;: {image.credit}, <span className="link-line">{image.licence}</span>
        <span className="sr-only"> (nouvel onglet)</span>
      </span>
    </a>
  )
}
