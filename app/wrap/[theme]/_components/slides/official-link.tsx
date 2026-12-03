// « Site officiel ↗ » (#52): the official page of a success or a project,
// next to its sources, in a new tab so the wrap stays where it was. The
// player leaves taps on links alone. The full « En savoir plus » panel is #6.
import type { CSSProperties } from 'react'

import type { Link } from '@/content/types'
import { cn } from '@/lib/utils'

type OfficialLinkProps = { link: Link; className?: string; style?: CSSProperties }

export function OfficialLink({ link, className, style }: OfficialLinkProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener"
      // 44px tall for the thumb, though the words are small print.
      className={cn(
        'inline-flex min-h-11 tap items-center self-start rounded-sm text-sm font-semibold link-line focus-ring',
        className,
      )}
      style={style}
    >
      {link.label}
      <span aria-hidden>&nbsp;↗</span>
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}
