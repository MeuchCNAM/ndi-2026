'use client'
// Drag the « En savoir plus » sheet down to close it (#83, D-019): from its
// grab handle at any time, or from anywhere once its content is scrolled to
// the top; the sheet follows the finger, and past a quarter of its height
// or on a flick down it closes, else it settles back. Pointer Events, no
// library. Scrolling up through the sources stays the browser's: a drag
// that starts upwards, or with content above, is never taken. While the
// sheet is open, Radix's scroll lock already stops a pull at the top from
// becoming a page scroll, so the pointer keeps reporting. Under reduced
// motion it doesn't follow: the sheet just closes on release.
import { type MouseEvent, type PointerEvent, useRef } from 'react'

import {
  commits,
  lockAxis,
  prefersReducedMotion,
  settle,
  speedOf,
  type Track,
  track,
} from '../gesture/swipe-math'

type Drag = { id: number; x0: number; y0: number; dragging: boolean; tracker: Track }

/** A click this soon after a drag is the drag's (a link under the finger stays shut). */
const CLICK_AFTER_DRAG_MS = 400

export function useDragClose(onClose: () => void) {
  const sheet = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const draggedAt = useRef(-Infinity)

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) return
    const fromHandle = event.target.closest('[data-grab]') !== null
    // The mouse drags by the handle only: elsewhere it selects text.
    if (!fromHandle && (event.pointerType === 'mouse' || (body.current?.scrollTop ?? 0) > 0)) return
    const tracker: Track = []
    track(tracker, event.clientX, event.clientY, event.timeStamp)
    drag.current = {
      id: event.pointerId,
      x0: event.clientX,
      y0: event.clientY,
      dragging: false,
      tracker,
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (!current || current.id !== event.pointerId) return
    const dy = event.clientY - current.y0
    track(current.tracker, event.clientX, event.clientY, event.timeStamp)
    if (!current.dragging) {
      const axis = lockAxis(event.clientX - current.x0, dy)
      if (!axis) return
      // Up or sideways: a scroll or nothing, never a drag.
      if (axis !== 'down') return void (drag.current = null)
      current.dragging = true
      draggedAt.current = Infinity
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (!prefersReducedMotion() && sheet.current) {
      sheet.current.style.transform = `translateY(${Math.max(0, dy)}px)`
    }
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    drag.current = null
    if (!current?.dragging || current.id !== event.pointerId) return
    draggedAt.current = event.timeStamp
    const dy = event.clientY - current.y0
    // Closing goes on from where the finger left it: the sheet's exit
    // animation only has an end, so it starts from this transform.
    if (commits(dy, sheet.current?.offsetHeight ?? 1, speedOf(current.tracker).y)) onClose()
    else settle(sheet.current, { transform: 'translateY(0)' })
  }

  function onPointerCancel() {
    const dragging = drag.current?.dragging
    drag.current = null
    draggedAt.current = -Infinity
    if (dragging) settle(sheet.current, { transform: 'translateY(0)' })
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (event.timeStamp - draggedAt.current > CLICK_AFTER_DRAG_MS) return
    event.preventDefault()
    event.stopPropagation()
  }

  return {
    sheet,
    body,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture },
  }
}
