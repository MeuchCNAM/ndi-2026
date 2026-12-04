// A project's photograph (D-017) across the top of its card. On a phone its
// credit follows (card-credit.tsx); from md (#133) the photograph is the
// card's 120px band and the credit moves to the card's foot.
//
// Until the photograph arrives (lazy, optimised on first request), the
// theme's band shows under it, not the grey `bg-ink/10` block it once was.
import Image from 'next/image'

import type { Project } from '@/content/types'
import { cn } from '@/lib/utils'

import { CardBand } from './card-band'
import { CardCredit } from './card-credit'

/** Where the crop keeps the subject (`Image['focus']`). */
const FOCUS = { left: 'object-left', center: 'object-center', right: 'object-right' } as const

export function CardPhoto({ image }: { image: NonNullable<Project['image']> }) {
  return (
    <>
      <CardBand className="aspect-video md:aspect-auto md:h-30">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          // The phone column (30rem at most), then the grid: 2 columns of
          // the 756px container at md, 3 then 4 of the wider one (lg, xl).
          sizes="(min-width: 80rem) 18.5rem, (min-width: 64rem) 20rem, (min-width: 48rem) 23rem, (max-width: 30rem) 100vw, 30rem"
          className={cn('object-cover', image.focus && FOCUS[image.focus])}
        />
      </CardBand>
      <CardCredit image={image} className="mx-5 md:hidden" />
    </>
  )
}
