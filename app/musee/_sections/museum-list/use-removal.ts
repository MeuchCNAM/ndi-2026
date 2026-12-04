'use client'
// « Ne plus suivre » and « Annuler » for Mon musée's list (#99). Unfollowing
// is instant in the store (the nav and home counts follow); what eases is the
// list: the card stays a moment, closing (`gone`), while the undo bar opens
// in its place; « Annuler » opens the card again (`back`) as the bar closes.
// The bar goes by itself after a few seconds, closing too.
import { useEffect, useState } from 'react'

import { TITLE_ID } from '../header'

import { SETTLE_MS } from './motion'

type Removed = { id: string; index: number; name: string; leaving: boolean }

/** Long enough to read the line and reach « Annuler » with a thumb. */
const UNDO_MS = 8000

/** After an undo, focus goes back to the card. */
function focusCard(id: string) {
  requestAnimationFrame(() => document.getElementById(`projet-${id}`)?.focus())
}

/** Clears a value `SETTLE_MS` after it is set: the end of its motion. */
function useLeaving<T>() {
  const [value, setValue] = useState<T | null>(null)
  useEffect(() => {
    if (value === null) return
    const timer = setTimeout(() => setValue(null), SETTLE_MS)
    return () => clearTimeout(timer)
  }, [value])
  return [value, setValue] as const
}

export function useRemoval<Card>(followAt: (id: string, index: number) => void) {
  const [removed, setRemoved] = useState<Removed | null>(null)
  const [gone, setGone] = useLeaving<Card>()
  const [back, setBack] = useLeaving<string>()

  useEffect(() => {
    if (!removed) return
    if (removed.leaving) {
      const timer = setTimeout(() => setRemoved(null), SETTLE_MS)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(() => {
      // Focus inside the bar would fall to the body: the title takes it.
      if (document.activeElement?.closest('[data-undo]')) document.getElementById(TITLE_ID)?.focus()
      setRemoved({ ...removed, leaving: true })
    }, UNDO_MS)
    return () => clearTimeout(timer)
  }, [removed])

  /** Call with the card as shown, then unfollow in the store. */
  const unfollow = (card: Card, id: string, index: number, name: string) => {
    setRemoved({ id, index, name, leaving: false })
    setGone(card)
    setBack(null)
  }
  const undo = () => {
    if (!removed || removed.leaving) return
    followAt(removed.id, removed.index)
    setRemoved({ ...removed, leaving: true })
    setGone(null)
    setBack(removed.id)
    focusCard(removed.id)
  }
  return { removed, gone, back, unfollow, undo }
}
