import { describe, expect, it } from 'vitest'

import { catalogue, getWrap } from '@/content'

import { FUTURE, PAST, switchIndex, tocOf } from './toc'

const wraps = catalogue.flatMap((entry) => (entry.wrap ? [entry.wrap] : []))

describe('the table of contents', () => {
  it('has one row per slide, in order, split at « Et maintenant ? »', () => {
    for (const wrap of wraps) {
      const [past, future] = tocOf(wrap)
      const rows = [...past.entries, ...future.entries]
      expect(rows.map((row) => row.index)).toEqual(wrap.slides.map((_, i) => i))
      expect(future.entries[0].index).toBe(switchIndex(wrap))
      expect(wrap.slides[switchIndex(wrap)].kind).toBe('switch')
    }
  })

  it('labels every row with one short line', () => {
    for (const wrap of wraps) {
      for (const row of tocOf(wrap).flatMap((half) => half.entries)) {
        expect(row.label.length).toBeGreaterThan(0)
        expect(row.label).not.toMatch(/\.$/)
      }
    }
  })

  it('dates every row of the first half', () => {
    for (const wrap of wraps) {
      expect(tocOf(wrap)[0].entries.every((row) => row.year !== null)).toBe(true)
    }
  })

  it('reads its halves and their years from the wrap', () => {
    const oceans = getWrap('oceans')!
    const [past, future] = tocOf(oceans)
    expect(past).toMatchObject({ title: PAST, span: '2006 → 2026' })
    expect(future).toMatchObject({ title: FUTURE, span: '2026 → 2046' })
    expect(past.entries[4]).toMatchObject({ index: 4, year: 2019 })
    expect(past.entries[4].label).toMatch(/^Les baleines à bosse .* la chasse$/)
    expect(past.entries[2].label).toMatch(/^1,55\sM de km²\sprotégés/)
    expect(future.entries[1].label).toBe('Projet : Le traité sur la haute mer')
  })
})
