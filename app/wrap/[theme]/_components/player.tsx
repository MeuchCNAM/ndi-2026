'use client'
// The wrap player (issue #5): full-screen stories in the phone column. The
// whole screen takes the slide's flat colour; taps (left third back, the
// rest forward), arrow keys, a segmented progress bar. No auto-advance
// timer: people read the figures, and a timer fails WCAG 2.2.1.
//
// Taps: the slide area handles them itself (by where the tap lands). It
// never scrolls (#46): every slide fits one screen, as a story does. A tap on a link
// or button inside a slide (« En savoir plus », « Suivre », « Partager »)
// is that control's, not a page turn: slide renderers just render buttons;
// so is anything in the « En savoir plus » panel (#6).
// The named tap-zone buttons under it are for the keyboard and screen readers.
// Swipes (#83, gesture/): sideways turns the page or plays the next wrap,
// down closes; never also a tap.
//
// Motion (#41, D-016): the new colour grows from the tap (motion/backdrop),
// each slide kind has its entrance, and going on while an entrance still
// runs completes it at once instead (motion/entrance); going back never
// waits, and shows the slide whole (someone going back wants to re-read).
import { type MouseEvent, useEffect, useLayoutEffect, useRef, useState } from 'react'

import type { Slide, Wrap } from '@/content/types'
import { cn } from '@/lib/utils'

import type { WrittenWrap } from './card-content'
import { useSwipe } from './gesture/use-swipe'
import { Backdrop, type Origin } from './motion/backdrop'
import { buzz, finishEntrance, isWipe } from './motion/entrance'
import { pickMotion } from './motion/variants'
import { PlayerHeader } from './player-header'
import { SlideCircle } from './slide-circle'
import { slideBlock, slideToken } from './slide-colors'
import { SlideView } from './slide-view'
import { TapZones } from './tap-zones'
import { useSideTint } from './use-side-tint'

type Nav = { index: number; from: Slide['color'] | null; origin: Origin }

/** The keyboard and the tap-zone buttons turn the page from the side they point to. */
const SIDE: Record<1 | -1, Origin> = { 1: { x: '100%', y: '50%' }, [-1]: { x: '0%', y: '50%' } }

type PlayerProps = { wrap: Wrap; written: readonly WrittenWrap[] }

export function Player({ wrap, written }: PlayerProps) {
  const [nav, setNav] = useState<Nav>({ index: 0, from: null, origin: SIDE[1] })
  const root = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const previousZone = useRef<HTMLButtonElement>(null)
  const nextZone = useRef<HTMLButtonElement>(null)
  const refocus = useRef<1 | -1 | null>(null)
  const wentBack = useRef(false)
  const count = wrap.slides.length
  const { index } = nav
  const slide = wrap.slides[index]
  const motion = pickMotion(wrap.theme, index, slide.kind)

  function go(delta: 1 | -1, origin: Origin = SIDE[delta]) {
    if (delta === 1 && finishEntrance(root.current)) return
    const next = Math.min(count - 1, Math.max(0, index + delta))
    if (next === index) return
    wentBack.current = delta === -1
    // A link or button of the old slide is about to go, and focus with it (#59).
    refocus.current = area.current?.contains(document.activeElement) ? delta : null
    setNav({ index: next, from: slide.color, origin })
    buzz()
  }

  const swipe = useSwipe({
    slide: content,
    frame: root,
    theme: wrap.theme,
    written,
    index,
    count,
    go,
  })

  useSideTint(slideToken(slide.color, wrap.theme))

  // Back: the slide is there at once; only the colour still grows from the tap.
  useLayoutEffect(() => {
    if (!wentBack.current) return
    finishEntrance(root.current, { keep: isWipe })
  }, [index])

  // Focus was in the old slide (#59): it lands on the tap zone that goes the
  // same way, so the next key goes on from there, instead of on <body>.
  useLayoutEffect(() => {
    if (refocus.current === null) return
    ;(refocus.current === 1 ? nextZone : previousZone).current?.focus()
    refocus.current = null
  }, [index])

  // Re-subscribed on every render, so `go` always sees the current slide.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      // A panel open over the slide (#6) keeps its arrow keys, wherever focus is.
      if (document.querySelector('[role="dialog"][data-state="open"]')) return
      if (event.key === 'ArrowRight') go(1)
      else if (event.key === 'ArrowLeft') go(-1)
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  function onTap(event: MouseEvent<HTMLDivElement>) {
    // A tap in the « En savoir plus » panel (#6) bubbles here through its
    // portal, though it is drawn outside the slide: never a page turn.
    if (!(event.target instanceof Element) || !event.currentTarget.contains(event.target)) return
    if (event.target.closest('a, button')) return
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const frame = root.current!.getBoundingClientRect()
    const origin = {
      x: `${Math.round(event.clientX - frame.left)}px`,
      y: `${Math.round(event.clientY - frame.top)}px`,
    }
    go(event.clientX - left < width / 3 ? -1 : 1, origin)
  }

  return (
    <div
      ref={root}
      data-testid="wrap-player"
      className={cn(
        'relative isolate flex h-dvh flex-col overflow-hidden on-color',
        slideBlock(slide.color, wrap.theme),
      )}
    >
      <Backdrop
        index={index}
        slide={slide}
        wipe={motion.wipe}
        from={nav.from}
        origin={nav.origin}
        theme={wrap.theme}
      />
      <SlideCircle key={index} color={slide.color} index={index} decor={motion.decor} />
      <PlayerHeader title={wrap.title} index={index} count={count} />
      <main className="relative flex min-h-0 flex-1 flex-col">
        {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a pointer shortcut: keyboard and screen readers have the tap-zone buttons and the arrow keys */}
        <div
          ref={area}
          data-testid="slide-area"
          onClick={onTap}
          {...swipe}
          // Pinch-zoom stays the browser's; every other touch move is a swipe.
          className="relative z-10 flex flex-1 cursor-pointer touch-pinch-zoom flex-col overflow-hidden"
        >
          <div ref={content} aria-live="polite" className="flex flex-1 flex-col">
            <p className="sr-only">
              Page {index + 1} sur {count}
            </p>
            <SlideView
              key={index}
              slide={slide}
              wrap={wrap}
              index={index}
              written={written}
              motion={motion}
            />
          </div>
        </div>
        <TapZones
          atStart={index === 0}
          atEnd={index === count - 1}
          onPrevious={() => go(-1)}
          onNext={() => go(1)}
          previousRef={previousZone}
          nextRef={nextZone}
        />
      </main>
    </div>
  )
}
