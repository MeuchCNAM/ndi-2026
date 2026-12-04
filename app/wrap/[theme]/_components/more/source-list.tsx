// The full list of sources in the « En savoir plus » panel (#6): each one a
// link to the page that was opened to check the figure (D-010), its own
// title (long ones wrap), then who published it and when.
import type { Source } from '@/content/types'

export function SourceList({ sources }: { sources: readonly Source[] }) {
  if (sources.length === 0) return null
  return (
    <section aria-labelledby="more-sources" className="flex flex-col gap-1">
      <h3 id="more-sources" className="text-sm font-bold">
        {sources.length > 1 ? 'Sources' : 'Source'}
      </h3>
      <ul className="flex flex-col">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener"
              className="flex min-h-11 tap flex-col justify-center rounded-sm py-2 focus-ring"
            >
              <span className="font-semibold wrap-break-word link-line">
                {source.title}
                <span className="sr-only"> (nouvel onglet)</span>
              </span>
              <span className="text-sm text-muted-foreground">
                {source.publisher}, {source.year}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
