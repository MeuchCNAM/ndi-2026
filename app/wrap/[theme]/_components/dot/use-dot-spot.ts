'use client'
// Measures the slide as it will be once its entrance has run (#147), then
// picks where its ink dot may sit (pick-spot.ts). No fixed height is clear on
// every slide, wrap and width: a line of text, a box or a photo reaches the
// edge somewhere. Measured again when the card is resized.
import { type RefObject, useLayoutEffect, useState } from 'react'

import { type Box, pickSpot } from './pick-spot'

/** Relative to the card, which the dot is placed in. */
function within(rect: DOMRect, card: DOMRect): Box {
  return {
    left: rect.left - card.left,
    top: rect.top - card.top,
    right: rect.right - card.left,
    bottom: rect.bottom - card.top,
  }
}

/**
 * Every line of text, box, picture and control drawn on the slide. A row of
 * a list (a project's timeline, its « who » and « where ») runs to the card's
 * edge: a dot beside it would read as one of its markers.
 */
function taken(slide: Element, card: DOMRect): Box[] {
  const rects: DOMRect[] = []
  const rows: Box[] = []
  const lines = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT)
  while (lines.nextNode()) {
    const text = lines.currentNode
    if (!text.textContent?.trim() || text.parentElement?.closest('.sr-only')) continue
    const range = document.createRange()
    range.selectNodeContents(text)
    rects.push(...range.getClientRects())
  }
  for (const el of slide.querySelectorAll('*')) {
    const style = getComputedStyle(el)
    const drawn =
      parseFloat(style.borderTopWidth) > 0 ||
      style.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
      el.matches('img, svg, a, button')
    if (drawn && style.opacity !== '0') rects.push(el.getBoundingClientRect())
    if (el.matches('li, dd'))
      rows.push({ ...within(el.getBoundingClientRect(), card), right: card.width })
  }
  const boxes = rects.filter((rect) => rect.width > 0 && rect.height > 0)
  return [...boxes.map((rect) => within(rect, card)), ...rows]
}

/**
 * Runs `measure` with every entrance of the card at its end, then puts them
 * back where they were, before anything is painted: the dot is placed at
 * once, and pops right after the circle, not once the slide has settled.
 */
function atEnd<T>(card: Element, measure: () => T): T {
  const entrances = card.getAnimations({ subtree: true }).flatMap((animation) => {
    const end = animation.effect?.getComputedTiming().endTime
    // An endless animation has no end to measure at.
    if (typeof end !== 'number' || end === Infinity) return []
    const was = animation.currentTime
    animation.currentTime = end
    return [{ animation, was }]
  })
  try {
    return measure()
  } finally {
    for (const { animation, was } of entrances) animation.currentTime = was ?? 0
  }
}

/**
 * The height the dot takes, as a fraction of the card's, among `spots`; null
 * while the slide is measured, and when no spot is clear (no dot then).
 */
export function useDotSpot(dot: RefObject<HTMLElement | null>, spots: readonly number[]) {
  const [spot, setSpot] = useState<number | null>(null)
  const key = spots.join()

  useLayoutEffect(() => {
    const card = dot.current?.parentElement
    const slide = card?.querySelector('[data-kind]')
    if (!dot.current || !card || !slide) return
    let live = true
    const measure = () =>
      // The fonts first: a fallback font wraps the lines elsewhere.
      void document.fonts.ready.then(() => {
        if (!live || !dot.current) return
        const frame = card.getBoundingClientRect()
        const at = within(dot.current.getBoundingClientRect(), frame)
        setSpot(
          pickSpot({
            // Its box at a height of 0: it is drawn at its current spot.
            dot: { ...at, top: 0, bottom: at.bottom - at.top },
            height: frame.height,
            spots: key.split(',').map(Number),
            taken: atEnd(card, () => taken(slide, frame)),
          }),
        )
      })
    const resized = new ResizeObserver(measure)
    resized.observe(card)
    return () => {
      live = false
      resized.disconnect()
    }
  }, [dot, key])

  return spot
}
