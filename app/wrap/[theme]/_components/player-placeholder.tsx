'use client'
// What the wrap route shows while its params resolve (#57): the player's
// full-screen block in the theme's colour (the first slides take it), so the
// colour arrives with the tap and the slide follows. useParams reads the
// URL in the browser; an unknown theme gets the plain ground.
import { useParams } from 'next/navigation'

import type { ThemeId } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

const isTheme = (id: unknown): id is ThemeId => typeof id === 'string' && id in themeColors

export function PlayerPlaceholder() {
  const { theme } = useParams<{ theme: string }>()
  return (
    <div
      aria-busy
      className={cn('h-dvh', isTheme(theme) ? themeColors[theme].block : 'bg-background')}
    />
  )
}
