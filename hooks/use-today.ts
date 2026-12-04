/*
 * Today (`YYYY-MM-DD`, local) in a Client Component: null on the server and
 * during hydration, the real day in the browser. With Cache Components,
 * reading the clock while prerendering is an error
 * (blocking-prerender-current-time-client), so never call todayIso() during
 * render: use this, and render a placeholder while it is null.
 */
import { useSyncExternalStore } from 'react'

import { todayIso } from '@/lib/storage/days'

const noSubscription = () => () => {}

export function useToday(): string | null {
  return useSyncExternalStore(noSubscription, todayIso, () => null)
}
