// What « En savoir plus » (#6) says, the same in the bottom sheet and in
// the desktop dock (#132): the context, then the official link and the
// photo credit, then every source.
import type { Ref } from 'react'

import { OfficialLink } from '@/components/ui/official-link'
import { cn } from '@/lib/utils'

import { PhotoCredit } from '../slides/photo-credit'
import type { More } from './more-content'
import { SourceList } from './source-list'

type MoreBodyProps = { more: More; ref?: Ref<HTMLDivElement>; className?: string }

export function MoreBody({ more, ref, className }: MoreBodyProps) {
  return (
    <div ref={ref} className={cn('flex flex-col gap-6', className)}>
      {more.detail ? <p className="text-lg/relaxed text-pretty">{more.detail}</p> : null}
      {/* Before the sources: on a short phone a long list would push it out of view. */}
      {more.link || more.image ? (
        <div className="flex flex-col border-b-2 border-dashed border-border pb-3">
          {more.link ? <OfficialLink link={more.link} className="text-base" /> : null}
          {more.image ? <PhotoCredit image={more.image} /> : null}
        </div>
      ) : null}
      <SourceList sources={more.sources} />
    </div>
  )
}
