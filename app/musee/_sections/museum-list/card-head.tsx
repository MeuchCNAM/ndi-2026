// The top of a Mon musée card: its theme, its « Nouvelle étape » pill (how
// many steps passed unseen, D-009), its name, then who and where. From md
// (#133) the grid's cards are short: the pill says « 2 nouvelles », the name
// keeps three lines' room so the cards of a row line up, and who and where
// stay for the phone.
import { MapPin, Users } from 'lucide-react'
import { useState } from 'react'

import { Chip } from '@/components/ui/chip'
import { themes } from '@/content'
import type { Project } from '@/content/types'
import { cn } from '@/lib/utils'

type CardHeadProps = { project: Project; freshCount: number; titleId: string }

/**
 * Once its steps are seen (the card opened) the pill fades out rather than
 * vanishing (#99): it keeps its last count and its place, so nothing moves,
 * and is hidden from screen readers. Reduced motion: gone at once.
 */
function FreshPill({ count }: { count: number }) {
  const [shown, setShown] = useState(count)
  if (count > 0 && count !== shown) setShown(count)
  if (shown === 0) return null
  return (
    <span
      aria-hidden={count === 0 || undefined}
      className={cn(
        'rounded-full bg-ink px-3 py-1 text-sm font-bold text-on-ink transition-opacity duration-300 ease-ui motion-reduce:transition-none',
        count === 0 && 'opacity-0',
      )}
    >
      {shown > 1 ? (
        <>
          {shown} nouvelles<span className="md:hidden"> étapes</span>
        </>
      ) : (
        'Nouvelle étape'
      )}
    </span>
  )
}

export function CardHead({ project, freshCount, titleId }: CardHeadProps) {
  const theme = themes.find((t) => t.id === project.theme)
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        {theme ? <Chip>{theme.name}</Chip> : null}
        <FreshPill count={freshCount} />
      </div>
      <h2
        id={titleId}
        className="font-heading text-3xl/tight font-black tracking-tight text-balance md:min-h-22.5 md:text-2xl/tight lg:min-h-19 lg:text-xl/tight"
      >
        {project.name}
      </h2>
      <dl className="flex flex-col gap-1.5 text-base/snug font-semibold md:hidden">
        <div className="flex gap-2">
          <dt className="pt-0.5">
            <Users aria-hidden className="size-5" />
            <span className="sr-only">Qui</span>
          </dt>
          <dd>{project.who}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="pt-0.5">
            <MapPin aria-hidden className="size-5" />
            <span className="sr-only">Où</span>
          </dt>
          <dd>{project.where}</dd>
        </div>
      </dl>
    </>
  )
}
