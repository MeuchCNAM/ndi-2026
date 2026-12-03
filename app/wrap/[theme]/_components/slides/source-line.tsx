// The short credit under a figure: first source's publisher and year, and
// how many more. The full list (titles, links) is the « En savoir plus »
// panel's job (#6). Visible on the slide because credibility is the product.
import type { Source } from '@/content/types'
import { cn } from '@/lib/utils'

type SourceLineProps = { sources: readonly Source[]; className?: string }

export function SourceLine({ sources, className }: SourceLineProps) {
  const [first, ...rest] = sources
  if (!first) return null
  const more = rest.length === 0 ? '' : ` et ${rest.length} autre${rest.length > 1 ? 's' : ''}`

  return (
    <p className={cn('text-sm font-medium', className)}>
      Source{rest.length > 0 ? 's' : ''}&nbsp;: {first.publisher}, {first.year}
      {more}
    </p>
  )
}
