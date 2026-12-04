'use client'
// Where the player's gestures leave to (#83): a swipe down goes where the
// close button goes (home), a swipe past the last slide where « Wrap
// suivant » goes (the same lib/next-wrap order, home when none is left).
import { useRouter } from 'next/navigation'

import type { ThemeId } from '@/content/types'
import { useStore } from '@/hooks/use-store'
import { nextWrap } from '@/lib/next-wrap'

import type { WrittenWrap } from '../card-content'

export function useLeave(theme: ThemeId, written: readonly WrittenWrap[]) {
  const router = useRouter()
  const { state, ready } = useStore()
  const next = nextWrap(theme, ready ? state.themes : [], written)
  return {
    onNextWrap: () => router.push(next ? `/wrap/${next.id}` : '/'),
    onClose: () => router.push('/'),
  }
}
