'use client'
// Mon musée at a glance: how many projects are followed, huge, and a badge
// when any of them has a « Nouvelle étape » (D-010). The block links to
// /musee (#11). Today and the counts are read only once the store is ready.
// From `md` (#131) the figure and its caption share a line, and the block
// ends on what it opens.
import Link from 'next/link'

import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { museumCounts } from '@/lib/museum-counts'
import { plural } from '@/lib/plural'
import { todayIso } from '@/lib/storage/days'
import { cn } from '@/lib/utils'

import { BLOCK, CAPTION, FIGURE, LABEL, LINKED, ROW, SMALL, WIDE } from './block'

const projects = catalogue.flatMap(({ wrap }) => wrap?.projects ?? [])

export function MuseumBlock() {
  const { state, ready } = useStore()
  const counts = ready ? museumCounts(state, projects, todayIso()) : undefined

  return (
    <Link
      href="/musee"
      className={cn(BLOCK, SMALL, WIDE, LINKED, 'bg-lavender text-lavender-foreground')}
    >
      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
        <h2 className={LABEL}>Mon musée</h2>
        {/* « 5 nouvelles étapes » wraps in a 360px half column: a 16px
            radius is a pill on one line and a soft box on two. */}
        {counts && counts.newSteps > 0 ? (
          <span className="-mt-1 max-w-full rounded-2xl bg-night px-2 py-0.5 text-sm/snug font-semibold text-cream md:whitespace-nowrap">
            {counts.newSteps} {plural(counts.newSteps, 'nouvelle étape', 'nouvelles étapes')}
          </span>
        ) : null}
      </div>
      {!counts ? null : counts.followed > 0 ? (
        <div className={ROW}>
          <p className={FIGURE}>{counts.followed}</p>
          <p className={CAPTION}>{plural(counts.followed, 'projet suivi', 'projets suivis')}</p>
        </div>
      ) : (
        <p className="mt-auto text-base/snug font-semibold md:mt-0">
          Suis un projet depuis un wrap.
        </p>
      )}
      {counts ? (
        <span className="hidden self-start text-base font-semibold link-line md:inline">
          {counts.newSteps > 0 ? 'Voir les nouvelles étapes' : 'Voir mon musée'}&nbsp;→
        </span>
      ) : null}
    </Link>
  )
}
