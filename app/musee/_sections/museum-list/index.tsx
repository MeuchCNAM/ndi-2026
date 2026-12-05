'use client'
// The followed projects as cards (#11), in the order followed. Nothing shows
// until the store is ready and today is known (D-009; the clock is never read
// while prerendering), so a returning visitor never sees the empty state flash.
//
// « Ne plus suivre » unfollows at once (the nav and home counts follow), and
// leaves an undo bar in the card's place for a few seconds; « Annuler »
// puts the project back where it was (followAt). Both ease (#99,
// use-removal.ts, slot.tsx), and the cards arrive staggered on load, once.
//
// From md (#133): the timeline of next steps, then filters, then a grid of
// equal-height cards: 2 columns, 3 from lg, 4 from xl (at 1024 wide four
// are too narrow for their buttons). A filtered-out card is hidden from md
// only, so a phone, which has no filters, always shows them all.
import { useEffect, useId, useState } from 'react'

import { useStore } from '@/hooks/use-store'
import { useToday } from '@/hooks/use-today'
import { museumCards } from '@/lib/museum'
import { plural } from '@/lib/plural'

import { projects } from '../../_components/projects'
import { NextSteps } from '../next-steps'

import { EmptyState } from './empty-state'
import { Filters } from './filters'
import { arriveDelay } from './motion'
import { ProjectCard } from './project-card'
import { Slot } from './slot'
import { UndoBar } from './undo-bar'
import { useFilter } from './use-filter'
import { useRemoval } from './use-removal'

type Card = ReturnType<typeof museumCards<(typeof projects)[number]>>[number]

/** Past the last card's arrival: cards shown after that (an undo) don't arrive again. */
const ARRIVAL_MS = 800

export function MuseumList() {
  const { state, ready, toggleFollow, followAt, markMilestonesSeen } = useStore()
  const today = useToday()
  const { removed, gone, back, unfollow, undo } = useRemoval<Card>(followAt)
  const [arriving, setArriving] = useState(true)
  const listId = useId()
  const shown = ready && today !== null
  useEffect(() => {
    if (!shown) return
    const timer = setTimeout(() => setArriving(false), ARRIVAL_MS)
    return () => clearTimeout(timer)
  }, [shown])
  const cards = ready && today ? museumCards(state, projects, today) : []
  const pending = removed && projects.find((p) => p.id === removed.id)?.theme
  const { options, shows } = useFilter(cards, pending || undefined)
  if (!ready || !today) return null
  if (cards.length === 0 && !removed) return <EmptyState />

  const newSteps = cards.reduce((n, card) => n + card.fresh.length, 0)
  const renderCard = (c: Card, i: number, motion?: 'in' | 'out') => (
    <Slot
      key={c.project.id}
      motion={motion}
      arrive={arriving && !motion ? arriveDelay(i) : undefined}
      filteredOut={!shows(c.project)}
    >
      <ProjectCard
        {...c}
        today={today}
        onUnfollow={() => {
          const { id, name } = c.project
          unfollow(c, id, state.followed.indexOf(id), name)
          toggleFollow(c.project)
        }}
        onSeen={(ids) => markMilestonesSeen(ids.map((id) => ({ projectId: c.project.id, id })))}
      />
    </Slot>
  )
  const items = cards.map((c, i) => renderCard(c, i, c.project.id === back ? 'in' : undefined))
  if (removed) {
    // In the card's place: its index among the cards still shown. The card
    // closes there while the bar opens; with « Annuler », the reverse.
    const at = state.followed.slice(0, removed.index).filter((id) => getsCard(cards, id)).length
    items.splice(
      at,
      0,
      ...(gone ? [renderCard(gone, at, 'out')] : []),
      <Slot key={`undo-${removed.id}`} motion={removed.leaving ? 'out' : 'in'}>
        <UndoBar name={removed.name} onUndo={undo} />
      </Slot>,
    )
  }

  const noneShown = !removed && !cards.some((c) => shows(c.project))
  return (
    <>
      <NextSteps cards={cards} shows={shows} />
      <section aria-label="Projets suivis" className="flex flex-col gap-3 px-5 md:gap-4 md:px-0">
        {/* From md the title's figures say it (stats.tsx). */}
        <p className="text-base font-semibold md:hidden">
          {cards.length} {plural(cards.length, 'projet suivi', 'projets suivis')}
          {newSteps > 0
            ? ` · ${newSteps} ${plural(newSteps, 'nouvelle étape', 'nouvelles étapes')}`
            : null}
        </p>
        <Filters options={options} controls={listId} />
        {noneShown ? (
          <p className="hidden text-base font-semibold md:block">
            Plus aucun projet suivi dans ce filtre.
          </p>
        ) : null}
        {/* The gap is each item's own padding, so it closes with the item. */}
        <ul
          id={listId}
          // While a card is open, the others keep their own height rather
          // than stretch to the open one's.
          className="-mb-3 flex flex-col md:grid md:grid-cols-2 md:gap-x-4 md:has-aria-expanded:items-start lg:grid-cols-3 xl:grid-cols-4"
        >
          {items}
        </ul>
      </section>
    </>
  )
}

function getsCard(cards: ReturnType<typeof museumCards>, id: string) {
  return cards.some((card) => card.project.id === id)
}
