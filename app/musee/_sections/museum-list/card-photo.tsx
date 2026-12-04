// A project's photograph (D-017) across the top of its card, then its credit
// in small print on the card's colour: the words never sit on the photo. The
// credit links to the file's page, where its licence stands (CC BY asks for it).
import Image from 'next/image'

import type { Project } from '@/content/types'
import { cn } from '@/lib/utils'

/** Where the crop keeps the subject (`Image['focus']`). */
const FOCUS = { left: 'object-left', center: 'object-center', right: 'object-right' } as const

export function CardPhoto({ image }: { image: NonNullable<Project['image']> }) {
  return (
    <>
      <div className="relative aspect-video bg-ink/10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          // The card spans the phone column, less 20px a side.
          sizes="(max-width: 30rem) 100vw, 30rem"
          className={cn('object-cover', image.focus && FOCUS[image.focus])}
        />
      </div>
      <a
        href={image.sourceUrl}
        target="_blank"
        rel="noopener"
        className="mx-5 inline-flex min-h-11 tap items-center self-start rounded-sm text-sm focus-ring"
      >
        <span>
          Photo&nbsp;: {image.credit}, <span className="link-line">{image.licence}</span>
          <span className="sr-only"> (nouvel onglet)</span>
        </span>
      </a>
    </>
  )
}
