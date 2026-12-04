'use client'
// Measures the slide once its entrance has settled (#147), then picks where
// its ink dot may sit (pick-spot.ts). No fixed height is clear on every
// slide, wrap and width: a line of text, a box or a photo reaches the edge
// somewhere. Measured again when the card is resized.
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

/** Every line of text, box, picture and control drawn on the slide. */
function taken(slide: Element): DOMRect[] {
  const rects: DOMRect[] = []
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
  }
  return rects.filter((rect) => rect.width > 0 && rect.height > 0)
}

/** Once every entrance in the card has run (an endless one would never). */
function settled(card: Element): Promise<unknown> {
  const entrances = card
    .getAnimations({ subtree: true })
    .filter((a) => a.effect?.getComputedTiming().endTime !== Infinity)
  return Promise.allSettled([document.fonts.ready, ...entrances.map((a) => a.finished)])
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
      settled(card).then(() => {
        if (!live || !dot.current) return
        const frame = card.getBoundingClientRect()
        const at = within(dot.current.getBoundingClientRect(), frame)
        setSpot(
          pickSpot({
            // Its box at a height of 0: it is drawn at its current spot.
            dot: { ...at, top: 0, bottom: at.bottom - at.top },
            height: frame.height,
            spots: key.split(',').map(Number),
            taken: taken(slide).map((rect) => within(rect, frame)),
          }),
        )
      })
    const resized = new ResizeObserver(() => void measure())
    resized.observe(card)
    return () => {
      live = false
      resized.disconnect()
    }
  }, [dot, key])

  return spot
}
