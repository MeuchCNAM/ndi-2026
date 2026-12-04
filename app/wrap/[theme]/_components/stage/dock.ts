'use client'
// Where « En savoir plus » docks on a desktop (#132): the stage's right
// column. The stage provides the element; the panel asks for it, and gets
// it only while the screen is wide enough for that column (`xl`, as the
// stage's grid). Anywhere else (a tablet, a phone) it stays a bottom sheet.
import { createContext, useContext, useSyncExternalStore } from 'react'

export const DockContext = createContext<HTMLElement | null>(null)

const WIDE = '(min-width: 80rem)'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(WIDE)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** The right column to dock into, or null when the panel is a sheet. */
export function useDock(): HTMLElement | null {
  const dock = useContext(DockContext)
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  )
  return wide ? dock : null
}
