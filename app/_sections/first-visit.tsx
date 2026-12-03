'use client'
// Sends a first-time visitor (no theme chosen) to onboarding. Only once the
// store is ready: before that every visitor looks new (D-009), and a
// returning user would be bounced too.
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { useStore } from '@/hooks/use-store'

export function FirstVisit() {
  const { state, ready } = useStore()
  const router = useRouter()
  const firstVisit = ready && state.themes.length === 0

  useEffect(() => {
    if (firstVisit) router.replace('/bienvenue')
  }, [firstVisit, router])

  return null
}
