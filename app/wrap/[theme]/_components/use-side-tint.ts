'use client'
// On a desktop, the blurred sides around the column (#47, app-frame.tsx)
// take the slide's colour and crossfade with it; back to the blobs on close.
import { useEffect } from 'react'

export function useSideTint(tint: string) {
  useEffect(() => {
    document.documentElement.style.setProperty('--backdrop', tint)
  }, [tint])
  useEffect(
    () => () => {
      document.documentElement.style.removeProperty('--backdrop')
    },
    [],
  )
}
