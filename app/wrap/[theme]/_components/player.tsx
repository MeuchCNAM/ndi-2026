'use client'
// The wrap player (issue #5): full-screen stories on a phone; from `md`, a
// story-shaped card on a stage (#132, stage/). The card takes the slide's
// flat colour; taps (left third back, the
// rest forward), arrow keys, a segmented progress bar. No auto-advance
// timer: people read the figures, and a timer fails WCAG 2.2.1.
//
// Taps: the slide area handles them itself (by where the tap lands). Every
// slide fits one screen, as a story does (#46); the area scrolls only when one
// can't, at 200 % text or zoom, so nothing is out of reach (#21). A tap on a link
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
import { Stage } from './stage/stage'
import { TapZones } from './tap-zones'
import { useSideTint } from './use-side-tint'
import { useSlideScroll } from './use-slide-scroll'

type Nav = { index: number; from: Slide['color'] | null; origin: Origin }

/** The keyboard and the tap-zone buttons turn the page from the side they point to. */
const SIDE: Record<1 | -1, Origin> = { 1: { x: '100%', y: '50%' }, [-1]: { x: '0%', y: '50%' } }

/**
 * The whole screen on a phone; from `md` a card on the stage (#132): the
 * story's 9:16, as tall as the stage leaves room for, but never narrower
 * than the phone the slides are made for (390px): a short window gives
 * up the ratio, not the slide. The card is the `slide-card` container, so
 * slides go compact when it is short (the `short` variant, #146), whatever
 * the window's height. Only from `md`: the phone keeps the window rule.
 */
const CARD = cn(
  'relative isolate flex h-dvh flex-col overflow-hidden on-color',
  'md:@container-size/slide-card md:aspect-9/16 md:h-full md:max-w-[calc(100vw-12rem)] md:min-w-[min(24.375rem,calc(100vw-12rem))] md:shrink-0 md:rounded-card md:border-3 md:border-ink xl:max-h-192',
)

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

  /** Any slide: a page turn, or a row of the table of contents (#132). */
  function show(next: number, origin: Origin = SIDE[next > index ? 1 : -1]) {
    if (next === index) return
    wentBack.current = next < index
    setNav({ index: next, from: slide.color, origin })
  }

  function go(delta: 1 | -1, origin: Origin = SIDE[delta]) {
    if (delta === 1 && finishEntrance(root.current)) return
    const next = Math.min(count - 1, Math.max(0, index + delta))
    if (next === index) return
    // A link or button of the old slide is about to go, and focus with it (#59).
    // So is the docked « En savoir plus » of that slide (#132).
    const active = document.activeElement
    const leaving = area.current?.contains(active) || active?.closest('[data-dock] [role=dialog]')
    refocus.current = leaving ? delta : null
    show(next, origin)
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

  const areaClass = useSlideScroll(area, content, index)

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
      // A sheet open over the slide (#6) keeps its arrow keys, wherever focus
      // is. The desktop dock (#132) doesn't cover the card: the page turns,
      // and the dock goes with the old slide.
      const open = document.querySelector('[role="dialog"][data-state="open"]')
      if (open && !open.closest('[data-dock]')) return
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
    <Stage wrap={wrap} index={index} onJump={show} onPrevious={() => go(-1)} onNext={() => go(1)}>
      <div
        ref={root}
        data-testid="wrap-player"
        className={cn(CARD, slideBlock(slide.color, wrap.theme))}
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
        {/* `wide`: from `md` the stage fills the window (app-frame.tsx, #137). */}
        <main data-frame="wide" className="relative flex min-h-0 flex-1 flex-col">
          {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a pointer shortcut: keyboard and screen readers have the tap-zone buttons and the arrow keys */}
          <div ref={area} data-testid="slide-area" onClick={onTap} {...swipe} className={areaClass}>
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
    </Stage>
  )
}
