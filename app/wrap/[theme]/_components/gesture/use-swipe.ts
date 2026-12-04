'use client'
// The player's touch gestures (#83, D-019), with Pointer Events: a
// sideways swipe turns the page (the slide follows the finger, then goes or
// snaps back), past the last slide it plays the next wrap, before the first
// it only gives a little; a swipe down closes the wrap (the player shrinks
// with the finger). Shortcuts only: every one of these is also a button.
//
// A swipe is never also a tap: the click that may follow it is swallowed
// before the slide's buttons or the tap handler see it. Gestures from the
// « En savoir plus » sheet reach the slide area only through React's portal
// and are left alone, and so are those starting at the left edge (iOS's
// back swipe). Under reduced motion nothing follows the finger: the page
// just changes on release.
import { type MouseEvent, type PointerEvent, type RefObject, useLayoutEffect, useRef } from 'react'

import type { ThemeId } from '@/content/types'

import type { WrittenWrap } from '../card-content'
import { finishEntrance } from '../motion/entrance'
import {
  type Axis,
  commits,
  EDGE_PX,
  lockAxis,
  prefersReducedMotion,
  rubberBand,
  settle,
  speedOf,
  type Track,
  track,
} from './swipe-math'
import { useLeave } from './use-leave'

type Drag = { id: number; x0: number; y0: number; axis: Axis | null; tracker: Track }

type SwipeOptions = {
  /** What moves sideways: the slide's content. */
  slide: RefObject<HTMLElement | null>
  /** What shrinks on a swipe down: the whole player. */
  frame: RefObject<HTMLElement | null>
  theme: ThemeId
  written: readonly WrittenWrap[]
  index: number
  count: number
  /** The player's page turn. */
  go: (delta: 1 | -1) => void
}

function place(el: HTMLElement | null, transform: string) {
  if (el) el.style.transform = transform
}

/** A click this soon after a swipe is the swipe's, not a tap. */
const CLICK_AFTER_SWIPE_MS = 400

export function useSwipe(options: SwipeOptions) {
  const { slide, frame, theme, index } = options
  const { onNextWrap, onClose } = useLeave(theme, options.written)
  const atStart = index === 0
  const atEnd = index === options.count - 1
  const drag = useRef<Drag | null>(null)
  const swipedAt = useRef(-Infinity)
  const busy = useRef(false)

  // The new page (or wrap) starts at rest, before it is painted.
  useLayoutEffect(() => {
    for (const el of [slide.current, frame.current]) el?.style.removeProperty('transform')
    frame.current?.style.removeProperty('opacity')
    busy.current = false
  }, [theme, index, slide, frame])

  function onTurn(delta: 1 | -1) {
    // A swipe means to go on: an entrance still running doesn't hold it back.
    finishEntrance(frame.current)
    options.go(delta)
  }

  function follow(dx: number, dy: number, axis: Axis) {
    if (prefersReducedMotion()) return
    if (axis === 'x')
      place(slide.current, `translateX(${dx > 0 && atStart ? rubberBand(dx) : dx}px)`)
    if (axis === 'down') {
      const y = Math.max(0, dy)
      const scale = 1 - Math.min(y / (frame.current?.offsetHeight ?? 1), 1) * 0.3
      place(frame.current, `translateY(${y / 2}px) scale(${scale})`)
    }
  }

  function release(dx: number, dy: number, axis: Axis) {
    const speed = speedOf(drag.current!.tracker)
    if (axis === 'x') {
      const delta = dx < 0 ? 1 : -1
      const possible = delta === 1 || !atStart
      if (possible && commits(Math.abs(dx), slide.current?.offsetWidth ?? 1, Math.abs(speed.x))) {
        busy.current = true
        const out = { transform: `translateX(${delta === 1 ? -100 : 100}%)` }
        return settle(slide.current, out, delta === 1 && atEnd ? onNextWrap : () => onTurn(delta))
      }
      return settle(slide.current, { transform: 'translateX(0)' })
    }
    if (axis === 'down') {
      if (commits(dy, frame.current?.offsetHeight ?? 1, speed.y)) {
        busy.current = true
        return settle(
          frame.current,
          { transform: 'translateY(25%) scale(0.7)', opacity: 0 },
          onClose,
        )
      }
      settle(frame.current, { transform: 'translateY(0) scale(1)' })
    }
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'mouse' || busy.current) return
    // A second finger (a pinch) ends the swipe.
    if (drag.current) return void (drag.current = null)
    // From the sheet, through the portal: not ours (see player.tsx's onTap).
    if (!(event.target instanceof Node) || !event.currentTarget.contains(event.target)) return
    if (event.clientX < EDGE_PX) return
    const tracker: Track = []
    track(tracker, event.clientX, event.clientY, event.timeStamp)
    drag.current = {
      id: event.pointerId,
      x0: event.clientX,
      y0: event.clientY,
      axis: null,
      tracker,
    }
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const current = drag.current
    if (!current || current.id !== event.pointerId) return
    const dx = event.clientX - current.x0
    const dy = event.clientY - current.y0
    track(current.tracker, event.clientX, event.clientY, event.timeStamp)
    if (!current.axis) {
      current.axis = lockAxis(dx, dy)
      if (!current.axis) return
      swipedAt.current = Infinity
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (current.axis !== 'up') follow(dx, dy, current.axis)
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const current = drag.current
    if (!current || current.id !== event.pointerId) return
    if (current.axis) {
      swipedAt.current = event.timeStamp
      if (current.axis !== 'up')
        release(event.clientX - current.x0, event.clientY - current.y0, current.axis)
    }
    drag.current = null
  }

  function onPointerCancel() {
    const axis = drag.current?.axis
    drag.current = null
    swipedAt.current = -Infinity
    if (axis === 'x') settle(slide.current, { transform: 'translateX(0)' })
    if (axis === 'down') settle(frame.current, { transform: 'translateY(0) scale(1)' })
  }

  function onClickCapture(event: MouseEvent<HTMLElement>) {
    if (event.timeStamp - swipedAt.current > CLICK_AFTER_SWIPE_MS) return
    event.preventDefault()
    event.stopPropagation()
  }

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture }
}
