// The top of a Mon musée card: its theme, its « Nouvelle étape » pill (how
// many steps passed unseen, D-009), its name, then who and where.
import { MapPin, Users } from 'lucide-react'

import { Chip } from '@/components/ui/chip'
import { themes } from '@/content'
import type { Project } from '@/content/types'
import { plural } from '@/lib/plural'

type CardHeadProps = { project: Project; freshCount: number; titleId: string }

function FreshPill({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <span className="rounded-full bg-ink px-3 py-1 text-sm font-bold text-on-ink">
      {count > 1
        ? `${count} ${plural(count, 'nouvelle étape', 'nouvelles étapes')}`
        : 'Nouvelle étape'}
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
        className="font-heading text-3xl/tight font-black tracking-tight text-balance"
      >
        {project.name}
      </h2>
      <dl className="flex flex-col gap-1.5 text-base/snug font-semibold">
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
