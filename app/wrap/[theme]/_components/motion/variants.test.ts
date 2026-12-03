import { describe, expect, it } from 'vitest'

import { getWrap, themes } from '@/content'
import type { Slide, ThemeId } from '@/content/types'

import { DECORS, ENTRANCES, pickMotion, TITLES, WIPES } from './variants'

const ids = themes.map((t) => t.id)
const oceans = getWrap('oceans')!.slides

/** A wrap's slides as kinds: the real Océans one, and a made-up long one. */
const SHAPES: Slide['kind'][][] = [
  oceans.map((s) => s.kind),
  [
    'text',
    ...Array<'figure'>(8).fill('figure'),
    'text',
    'switch',
    'project',
    'project',
    'remains',
    'recap',
  ],
]

const play = (theme: ThemeId, kinds: Slide['kind'][]) =>
  kinds.map((kind, i) => ({ kind, ...pickMotion(theme, i, kind) }))

const count = <T>(values: T[]) => {
  const out = new Map<T, number>()
  for (const v of values) out.set(v, (out.get(v) ?? 0) + 1)
  return out
}

describe('pickMotion', () => {
  it('is deterministic', () => {
    for (const theme of ids) expect(play(theme, SHAPES[0])).toEqual(play(theme, SHAPES[0]))
  })

  it('only picks what each kind has', () => {
    for (const theme of ids)
      for (const m of play(theme, SHAPES[1])) {
        expect(ENTRANCES[m.kind]).toContain(m.entrance)
        expect(TITLES).toContain(m.title)
        expect(DECORS).toContain(m.decor)
      }
  })

  it('has no wipe on the first slide, and the sweep on « Et maintenant ? » only', () => {
    for (const theme of ids)
      for (const [i, m] of play(theme, SHAPES[0]).entries()) {
        if (i === 0) expect(m.wipe).toBeNull()
        else if (m.kind === 'switch') expect(m.wipe).toBe('sweep')
        else expect(WIPES).toContain(m.wipe)
      }
  })

  it('never repeats a wipe, title, circle or same-kind entrance between neighbours', () => {
    for (const theme of ids)
      for (const kinds of SHAPES) {
        const motion = play(theme, kinds)
        for (let i = 1; i < motion.length; i++) {
          const [a, b] = [motion[i - 1], motion[i]]
          expect(b.wipe, `${theme} slide ${i}`).not.toBe(a.wipe)
          expect(b.title).not.toBe(a.title)
          expect(b.decor).not.toBe(a.decor)
          if (a.kind === b.kind) expect(b.entrance).not.toBe(a.entrance)
        }
      }
  })

  it('spreads every wipe and entrance over a wrap', () => {
    for (const theme of ids) {
      const motion = play(theme, SHAPES[1])
      const wipes = count(motion.map((m) => m.wipe).filter((w) => w && w !== 'sweep'))
      expect(wipes.size).toBe(WIPES.length)
      // In turn, each as often as another; the switch's turn goes to the sweep.
      const uses = [...wipes.values()]
      expect(Math.max(...uses) - Math.min(...uses)).toBeLessThanOrEqual(2)

      const figures = motion.filter((m) => m.kind === 'figure').map((m) => m.entrance)
      expect(new Set(figures).size).toBe(ENTRANCES.figure.length)
    }
  })

  it('gives each wrap its own order', () => {
    const orders = new Set(ids.map((theme) => JSON.stringify(play(theme, SHAPES[0]))))
    expect(orders.size).toBe(ids.length)
  })

  it('offers at least 5 wipes and 3 entrances per kind', () => {
    expect(WIPES.length).toBeGreaterThanOrEqual(5)
    for (const pool of Object.values(ENTRANCES)) expect(pool.length).toBeGreaterThanOrEqual(3)
  })
})
