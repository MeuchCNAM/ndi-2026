'use client'
// Today's wrap, shared by the bento's first block, « Tous les wraps »
// (which lists the other themes) and Mon musée's empty state (#11). Undefined until the store is ready: today
// is only read in the browser (with Cache Components, the current time
// during the prerender is an error), and the pick follows the saved themes.
import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { todayIso } from '@/lib/storage/days'
import { wrapOfTheDay } from '@/lib/wrap-of-the-day'

export function useTodayPick() {
  const { state, ready } = useStore()
  const pick = ready ? wrapOfTheDay(todayIso(), state.themes, catalogue) : undefined
  return { pick, ready }
}
