import { describe, expect, it } from 'vitest'

import { catalogue } from '@/content'
import type { Wrap } from '@/content/types'

import { dayLabel, glimpse } from './glimpse'

const base: Pick<Wrap, 'title' | 'slides' | 'projects'> = {
  title: 'Énergie : 2006 → 2046',
  slides: [
    { kind: 'figure', color: 'blue', value: '2 pour 1', label: 'x', sources: [] },
    { kind: 'figure', color: 'theme', value: '×3', label: 'x', sources: [] },
  ],
  projects: [],
}

describe('glimpse', () => {
  it('takes the years from the span and the shortest figure', () => {
    expect(glimpse(base)).toEqual(['2006', '×3', '2046'])
  })

  it('falls back on the first dated slide and the last milestone', () => {
    const wrap = {
      title: 'Sans dates',
      slides: [{ kind: 'year' as const, color: 'blue' as const, year: 2008 }],
      projects: [{ milestones: [{ date: '2031-12-31' }, { date: '2045-06-01' }] }],
    } as unknown as Wrap
    expect(glimpse(wrap)).toEqual(['2008', '2045'])
  })

  it('gives three short values for every written wrap', () => {
    for (const { wrap } of catalogue) {
      if (!wrap) continue
      const values = glimpse(wrap)
      expect(values).toHaveLength(3)
      for (const v of values) expect(v.length).toBeLessThanOrEqual(6)
    }
  })
})

describe('dayLabel', () => {
  it('names the day in French', () => {
    expect(dayLabel('2026-12-04')).toBe('vendredi 4 décembre')
  })
})
