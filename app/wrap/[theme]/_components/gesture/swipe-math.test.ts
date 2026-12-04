import { describe, expect, it } from 'vitest'

import { commits, lockAxis, rubberBand, speedOf, type Track, track } from './swipe-math'

describe('swipe math', () => {
  it('picks a direction only past the slop', () => {
    expect(lockAxis(4, 3)).toBeNull()
    expect(lockAxis(-30, 8)).toBe('x')
    expect(lockAxis(5, 40)).toBe('down')
    expect(lockAxis(5, -40)).toBe('up')
  })

  it('commits past a quarter of the screen, or on a flick', () => {
    expect(commits(100, 390, 0.1)).toBe(true)
    expect(commits(60, 390, 0.1)).toBe(false)
    expect(commits(60, 390, 0.8)).toBe(true)
    expect(commits(20, 390, 2)).toBe(false)
    expect(commits(-200, 390, 2)).toBe(false)
  })

  it('gives a little at the ends, no more', () => {
    expect(rubberBand(80)).toBe(20)
    expect(rubberBand(1000)).toBe(40)
    expect(rubberBand(-80)).toBe(-20)
  })

  it('measures the speed over the last tenth of a second', () => {
    const samples: Track = []
    track(samples, 0, 0, 0)
    track(samples, 10, 0, 200)
    track(samples, 60, 0, 250)
    track(samples, 110, 0, 300)
    expect(speedOf(samples).x).toBe(1)
  })
})
