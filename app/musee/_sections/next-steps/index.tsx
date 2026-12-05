'use client'
// « Les prochaines étapes, d’ici 2046 » (#133), from md: a 2026 → 2046 axis
// with one dot per followed project at the date of its next step, in its
// theme's colour, and its label. The labels' rows and wordings come from
// their measured widths (place.ts), so they never overlap. A screen reader
// gets the same steps as a list. A project with every step passed has no dot.
import { useMemo } from 'react'

import type { Project } from '@/content/types'
import { dayLabel } from '@/lib/timeline'

import { Axis } from './axis'
import { labelVariants } from './labels'
import { LABEL } from './mark'
import { useLabelWidths } from './use-label-widths'

type Milestone = Project['milestones'][number]

type NextStepsProps = {
  cards: readonly { project: Project; next: Milestone | null }[]
  /** Whether the list's filter shows a project's card (use-filter.ts). */
  shows: (project: Project) => boolean
}

export function NextSteps({ cards, shows }: NextStepsProps) {
  const steps = useMemo(
    () =>
      cards.flatMap(({ project, next }) =>
        next ? [{ project, next, variants: labelVariants(project.name, next.date) }] : [],
      ),
    [cards],
  )
  const key = steps.map((s) => `${s.project.id}@${s.next.date}`).join()
  const { axis, ruler, measured } = useLabelWidths(key)
  if (steps.length === 0) return null

  return (
    <section
      aria-labelledby="next-steps-title"
      className="hidden flex-col gap-4 rounded-card bg-paper px-6 pt-5.5 pb-6 text-ink md:flex lg:px-8 lg:pt-6 lg:pb-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="next-steps-title" className="font-heading text-2xl font-black tracking-tight">
          Les prochaines étapes, d’ici 2046
        </h2>
        <p className="text-sm text-muted-foreground">
          Une pastille par projet, à sa prochaine étape
        </p>
      </div>
      <ol className="sr-only">
        {steps.map(({ project, next }) => (
          <li key={project.id}>
            {project.name}&nbsp;: {next.label}, {dayLabel(next.date)}
          </li>
        ))}
      </ol>
      <div ref={axis} aria-hidden className="relative">
        {measured ? <Axis steps={steps} measured={measured} shows={shows} /> : null}
        {/* Every wording once, unseen, to measure it; clipped so it never scrolls the page. */}
        <div className="invisible absolute inset-x-0 top-0 h-0 overflow-hidden">
          <div ref={ruler} className="flex w-max flex-col items-start">
            {steps.map(({ project, variants }) => (
              <div key={project.id} data-mark className="flex">
                {variants.map((v) => (
                  <span key={v} className={LABEL}>
                    {v}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
