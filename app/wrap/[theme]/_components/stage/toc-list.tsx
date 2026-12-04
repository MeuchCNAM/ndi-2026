// The rows of the table of contents (#132): each half under its title, one
// button per slide (its year, its short label), the current one in ink. A
// row jumps to that slide. Shared by the desktop column and the tablet
// sheet; `roomy` gives the sheet's rows a finger's height.
//
// One tab stop (a roving tabindex): Tab lands on the current row and goes
// on to the card; ↑ ↓, Home and End move between rows. ← → stay the
// player's page turns.
import type { KeyboardEvent } from 'react'

import { cn } from '@/lib/utils'

import type { TocHalf } from './toc'

type TocListProps = {
  halves: readonly TocHalf[]
  index: number
  onJump: (index: number) => void
  roomy?: boolean
}

const STEP: Record<string, (at: number, last: number) => number> = {
  ArrowDown: (at, last) => Math.min(last, at + 1),
  ArrowUp: (at) => Math.max(0, at - 1),
  Home: () => 0,
  End: (_, last) => last,
}

function onRowKey(event: KeyboardEvent<HTMLDivElement>) {
  const step = STEP[event.key]
  if (!step) return
  const rows = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-toc-row]')]
  const at = rows.indexOf(document.activeElement as HTMLElement)
  if (at === -1) return
  event.preventDefault()
  rows[step(at, rows.length - 1)].focus()
}

export function TocList({ halves, index, onJump, roomy = false }: TocListProps) {
  return (
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- only moves focus between the row buttons inside
    <div onKeyDown={onRowKey} className="flex flex-col gap-3">
      {halves.map((half) => (
        <section key={half.title} aria-label={half.title} className="flex flex-col gap-1">
          <h2 className="px-3 text-sm font-bold text-muted-foreground">
            {half.title}
            {half.span ? ` · ${half.span}` : null}
          </h2>
          <ol className="flex flex-col gap-0.5">
            {half.entries.map((entry) => {
              const current = entry.index === index
              return (
                <li key={entry.index}>
                  <button
                    type="button"
                    data-toc-row
                    tabIndex={current ? 0 : -1}
                    aria-current={current ? 'step' : undefined}
                    onClick={() => onJump(entry.index)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg px-3 text-left text-sm focus-ring transition-colors',
                      roomy ? 'min-h-11 text-base' : 'min-h-7.5',
                      current
                        ? 'bg-ink font-bold text-on-ink'
                        : 'font-medium hover:bg-raised active:bg-raised',
                    )}
                  >
                    <span className="w-10 shrink-0 font-bold tabular-nums">{entry.year}</span>
                    <span title={entry.label} className="truncate">
                      {entry.label}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}
