import { describe, expect, it } from 'vitest'

import { CLEARANCE, gap, pickSpot } from './pick-spot'

// A 16px dot at the right edge of a 390×800 card.
const dot = { left: 370, top: 0, right: 386, bottom: 16 }
const line = (top: number, right = 366) => ({ left: 24, top, right, bottom: top + 20 })

describe('gap', () => {
  it('is 0 for boxes that touch, the diagonal for boxes apart', () => {
    expect(gap(line(0), line(20))).toBe(0)
    expect(
      gap({ left: 0, top: 0, right: 1, bottom: 1 }, { left: 4, top: 5, right: 6, bottom: 6 }),
    ).toBe(5)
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
