// One theme in « Tous les wraps » from `md` (#131): a tile in the theme's
// colour with its name, the tick of a chosen theme, and the wrap's first
// project to follow (the first project slide: the one whose next milestone
// comes first, content/types.ts). The wrap of the day gets an ink border.
// A written wrap makes the whole tile a link; one still being written says
// « Bientôt ».
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Tick } from '@/components/ui/tick'
import type { Theme, Wrap } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

type ThemeTileProps = { theme: Theme; wrap: Wrap | null; favourite: boolean; today: boolean }

export const TILE =
  'flex h-28 w-full flex-col justify-between rounded-xl border-2 px-4.5 py-4 lg:h-37 lg:px-5 lg:py-4.5'

function firstProject(wrap: Wrap) {
  const slide = wrap.slides.find((s) => s.kind === 'project')
  const id = slide?.kind === 'project' ? slide.projectId : undefined
  return wrap.projects.find((p) => p.id === id) ?? wrap.projects[0]
}

export function ThemeTile({ theme, wrap, favourite, today }: ThemeTileProps) {
  const next = wrap ? firstProject(wrap) : undefined
  const look = cn(TILE, themeColors[theme.id].block, today ? 'border-ink' : 'border-transparent')
  const body = (
    <>
      <span className="flex items-center justify-between gap-2">
        <span
          className={cn(
            'truncate font-heading text-2xl font-black',
            // « Alimentation » steps down to fit beside its tick in a 4-column tile.
            theme.name.length <= 10 ? 'lg:text-3xl' : 'lg:text-xl xl:text-2xl',
          )}
        >
          {theme.name}
          {favourite ? <span className="sr-only">, dans tes thèmes</span> : null}
          {today ? <span className="sr-only">, le wrap du jour</span> : null}
        </span>
        {favourite ? <Tick className="size-6.5 lg:size-7" /> : null}
      </span>
      <span className="flex items-end justify-between gap-3">
        <span className="min-w-0 truncate text-sm/snug font-semibold lg:line-clamp-2 lg:whitespace-normal">
          {!wrap ? 'Bientôt' : next ? <>À suivre&nbsp;: {next.name}</> : null}
        </span>
        {wrap ? (
          <span
            aria-hidden
            className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-paper text-ink lg:flex"
          >
            <ArrowRight className="size-4" strokeWidth={2.5} />
          </span>
        ) : null}
      </span>
    </>
  )
  if (!wrap) return <div className={look}>{body}</div>
  return (
    // The border darkens on hover too: that is what shows under reduced
    // motion, like the bento's blocks. Today's tile keeps its ink border.
    <Link
      href={`/wrap/${theme.id}`}
      className={cn(
        look,
        'tap focus-ring tap-lift',
        !today && 'hover:border-ink/50 active:border-ink/70',
      )}
    >
      {body}
    </Link>
  )
}
