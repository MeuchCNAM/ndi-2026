'use client'
// The followed projects as cards (#11), in the order followed. Nothing shows
// until the store is ready and today is known (D-009; the clock is never read
// while prerendering), so a returning visitor never sees the empty state flash.
//
// « Ne plus suivre » unfollows at once (the nav and home counts follow), and
// leaves an undo bar in the card's place for a few seconds; « Annuler »
// puts the project back where it was (followAt).
import { useEffect, useState } from 'react'

import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { useToday } from '@/hooks/use-today'
import { museumCards } from '@/lib/museum'
import { plural } from '@/lib/plural'

import { TITLE_ID } from '../header'

import { EmptyState } from './empty-state'
import { ProjectCard } from './project-card'
import { UndoBar } from './undo-bar'

const projects = catalogue.flatMap(({ wrap }) => wrap?.projects ?? [])

type Removed = { id: string; index: number; name: string }

/** Long enough to read the line and reach « Annuler » with a thumb. */
const UNDO_MS = 8000

/** After an undo, focus goes back to the card. */
function focusCard(id: string) {
  requestAnimationFrame(() => document.getElementById(`projet-${id}`)?.focus())
}

export function MuseumList() {
  const { state, ready, toggleFollow, followAt, markMilestonesSeen } = useStore()
  const today = useToday()
  const [removed, setRemoved] = useState<Removed | null>(null)

  useEffect(() => {
    if (!removed) return
    const timer = setTimeout(() => {
      // Focus inside the bar would fall to the body: the title takes it.
      if (document.activeElement?.closest('[data-undo]')) document.getElementById(TITLE_ID)?.focus()
      setRemoved(null)
    }, UNDO_MS)
    return () => clearTimeout(timer)
  }, [removed])
  if (!ready || !today) return null

  const cards = museumCards(state, projects, today)
  if (cards.length === 0 && !removed) return <EmptyState />

  const newSteps = cards.reduce((n, card) => n + card.fresh.length, 0)
  const unfollow = (project: (typeof projects)[number]) => {
    const { id, name } = project
    setRemoved({ id, index: state.followed.indexOf(id), name })
    toggleFollow(project)
  }
  const undo = () => {
    if (!removed) return
    followAt(removed.id, removed.index)
    setRemoved(null)
    focusCard(removed.id)
  }
  const items = cards.map((card) => (
    <li key={card.project.id}>
      <ProjectCard
        {...card}
        today={today}
        onUnfollow={() => unfollow(card.project)}
        onSeen={(ids) => markMilestonesSeen(ids.map((id) => ({ projectId: card.project.id, id })))}
      />
    </li>
  ))
  if (removed) {
    // In the card's place: its index among the cards still shown.
    const at = state.followed.slice(0, removed.index).filter((id) => getsCard(cards, id)).length
    items.splice(
      at,
      0,
      <li key={`undo-${removed.id}`}>
        <UndoBar name={removed.name} onUndo={undo} />
      </li>,
    )
  }

  return (
    <section aria-label="Projets suivis" className="flex flex-col gap-3 px-5">
      <p className="text-base font-semibold">
        {cards.length} {plural(cards.length, 'projet suivi', 'projets suivis')}
        {newSteps > 0
          ? ` · ${newSteps} ${plural(newSteps, 'nouvelle étape', 'nouvelles étapes')}`
          : null}
      </p>
      <ul className="flex flex-col gap-3">{items}</ul>
    </section>
  )
}

function getsCard(cards: ReturnType<typeof museumCards>, id: string) {
  return cards.some((card) => card.project.id === id)
}
