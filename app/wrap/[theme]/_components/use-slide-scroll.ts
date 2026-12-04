'use client'
// Whether the slide is taller than its area (200 % text or zoom, #21): only
// then does the area scroll, and leave vertical touch moves to the browser.
// Otherwise a swipe down stays the player's (D-019). Each page starts at its top.
import { type RefObject, useEffect, useLayoutEffect, useState } from 'react'

import { cn } from '@/lib/utils'

export function useSlideScroll(
  area: RefObject<HTMLElement | null>,
  content: RefObject<HTMLElement | null>,
  index: number,
) {
  const [scrolls, setScrolls] = useState(false)

  useLayoutEffect(() => {
    area.current?.scrollTo(0, 0)
  }, [area, index])

  useEffect(() => {
    const frame = area.current
    const inner = content.current
    if (!frame || !inner) return
    const observer = new ResizeObserver(() =>
      setScrolls(frame.scrollHeight > frame.clientHeight + 1),
    )
    observer.observe(frame)
    observer.observe(inner)
    return () => observer.disconnect()
  }, [area, content, index])

  // Pinch-zoom stays the browser's; every other touch move is a swipe, but
  // for the vertical ones of a slide that has to scroll.
  return cn(
    'relative z-10 flex flex-1 cursor-pointer touch-pinch-zoom flex-col overflow-x-hidden',
    scrolls ? 'touch-pan-y overflow-y-auto' : 'overflow-y-hidden',
  )
}
