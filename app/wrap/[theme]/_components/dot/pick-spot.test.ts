import { describe, expect, it } from 'vitest'

import { CLEARANCE, clear, pickSpot, ROW_CLEARANCE } from './pick-spot'

// A 16px dot at the right edge of a 390×800 card.
const dot = { left: 370, top: 0, right: 386, bottom: 16 }
const line = (top: number, right = 366) => ({ left: 24, top, right, bottom: top + 20 })

describe('clear', () => {
  const at = { left: 370, top: 100, right: 386, bottom: 116 }

  it('needs CLEARANCE above or below', () => {
    expect(clear(at, line(100 - CLEARANCE - 20))).toBe(true)
    expect(clear(at, line(100 - CLEARANCE - 19))).toBe(false)
  })

  it('needs ROW_CLEARANCE beside, on the same row', () => {
    expect(clear(at, line(98, 370 - ROW_CLEARANCE))).toBe(true)
    expect(clear(at, line(98, 370 - ROW_CLEARANCE + 1))).toBe(false)
  })
})

describe('pickSpot', () => {
  const spots = [1 / 3, 1 / 2, 2 / 3]

  it('takes the first spot when nothing is near it', () => {
    expect(pickSpot({ dot, height: 800, spots, taken: [line(100)] })).toBe(1 / 3)
  })

  it('skips a spot where a line reaches the edge beside the dot', () => {
    expect(pickSpot({ dot, height: 800, spots, taken: [line(260)] })).toBe(1 / 2)
  })

  it('keeps a spot beside a short line', () => {
    expect(pickSpot({ dot, height: 800, spots, taken: [line(260, 200)] })).toBe(1 / 3)
  })

  it('keeps its clearance above and below', () => {
    // The dot at 1/3 spans 258.7–274.7: a line ending just over CLEARANCE above is fine.
    const above = line(258.7 - CLEARANCE - 20 - 1)
    expect(pickSpot({ dot, height: 800, spots, taken: [above] })).toBe(1 / 3)
  })

  it('gives up the dot when every spot is taken', () => {
    const box = { left: 0, top: 0, right: 390, bottom: 800 }
    expect(pickSpot({ dot, height: 800, spots, taken: [box] })).toBeNull()
  })
})
