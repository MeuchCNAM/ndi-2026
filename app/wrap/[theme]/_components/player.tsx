'use client'
// The wrap player (issue #5): full-screen stories in the phone column. The
// whole screen takes the slide's flat colour; taps (left third back, the
// rest forward), arrow keys, a segmented progress bar. No auto-advance
// timer: people read the figures, and a timer fails WCAG 2.2.1.
//
// Taps: the slide area handles them itself (by where the tap lands), so it
// can also scroll when a slide is taller than a short phone. A tap on a link
// or button inside a slide (« En savoir plus », « Suivre », « Partager »)
// is that control's, not a page turn: slide renderers just render buttons.
// The named tap-zone buttons under it are for the keyboard and screen readers.
import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react'

import type { Wrap } from '@/content/types'
import { cn } from '@/lib/utils'

import { PlayerHeader } from './player-header'
import { SlideCircle } from './slide-circle'
import { slideBlock } from './slide-colors'
import { SlideView } from './slide-view'
import { TapZones } from './tap-zones'

export function Player({ wrap }: { wrap: Wrap }) {
  const [index, setIndex] = useState(0)
  const scroller = useRef<HTMLDivElement>(null)
  const count = wrap.slides.length
  const slide = wrap.slides[index]

  const go = useCallback(
    (delta: 1 | -1) => setIndex((i) => Math.min(count - 1, Math.max(0, i + delta))),
    [count],
  )

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      // A panel open over the slide (#6) keeps its arrow keys.
      if (event.target instanceof Element && event.target.closest('[role="dialog"]')) return
      if (event.key === 'ArrowRight') go(1)
      else if (event.key === 'ArrowLeft') go(-1)
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [go])

  // A long slide scrolled to its end: the next one starts at its top.
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [index])

  function onTap(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest('a, button')) return
    const { left, width } = event.currentTarget.getBoundingClientRect()
    go(event.clientX - left < width / 3 ? -1 : 1)
  }

  return (
    <div
      data-testid="wrap-player"
      className={cn(
        'relative isolate flex h-dvh flex-col overflow-hidden on-color motion-safe:transition-colors motion-safe:duration-300',
        slideBlock(slide.color, wrap.theme),
      )}
    >
      <SlideCircle key={index} color={slide.color} index={index} />
      <PlayerHeader title={wrap.title} index={index} count={count} />
      <main className="relative flex min-h-0 flex-1 flex-col">
        {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a pointer shortcut: keyboard and screen readers have the tap-zone buttons and the arrow keys */}
        <div
          ref={scroller}
          onClick={onTap}
          className="relative z-10 flex flex-1 cursor-pointer touch-manipulation flex-col overflow-y-auto overscroll-contain"
        >
          <div aria-live="polite" className="flex flex-1 flex-col">
            <p className="sr-only">
              Page {index + 1} sur {count}
            </p>
            <SlideView key={index} slide={slide} wrap={wrap} index={index} />
          </div>
        </div>
        <TapZones
          atStart={index === 0}
          atEnd={index === count - 1}
          onPrevious={() => go(-1)}
          onNext={() => go(1)}
        />
      </main>
    </div>
  )
}
