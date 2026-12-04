'use client'
// The axis's width and every label wording's width, measured in the browser
// (#133): place.ts needs real widths, which depend on the font and the
// screen. Measured again when the axis resizes and once the fonts are in.
import { type RefObject, useLayoutEffect, useRef, useState } from 'react'

type Measured = { width: number; widths: number[][] }

/**
 * `axis` is the box the labels go in; `ruler` holds one invisible span per
 * wording, grouped per mark (`data-mark`), in the order of the marks.
 */
export function useLabelWidths(key: string): {
  axis: RefObject<HTMLDivElement | null>
  ruler: RefObject<HTMLDivElement | null>
  measured: Measured | null
} {
  const axis = useRef<HTMLDivElement>(null)
  const ruler = useRef<HTMLDivElement>(null)
  const [measured, setMeasured] = useState<Measured | null>(null)

  useLayoutEffect(() => {
    const box = axis.current
    if (!box) return
    const measure = () => {
      const groups = [...(ruler.current?.querySelectorAll('[data-mark]') ?? [])]
      setMeasured({
        width: box.clientWidth,
        widths: groups.map((g) => [...g.children].map((s) => (s as HTMLElement).offsetWidth)),
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    let live = true
    void document.fonts.ready.then(() => live && measure())
    return () => {
      live = false
      observer.disconnect()
    }
  }, [key])

  return { axis, ruler, measured }
}
