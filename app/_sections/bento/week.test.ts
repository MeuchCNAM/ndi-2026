import { describe, expect, it } from 'vitest'

import { weekMarks } from './week'

describe('weekMarks', () => {
  it('runs Monday to Sunday around today', () => {
    // 2026-12-04 is a Friday: Monday is 2026-11-30.
    const visits = ['2026-11-29', '2026-11-30', '2026-12-02', '2026-12-04']
    expect(weekMarks(visits, '2026-12-04')).toEqual([
      'visited',
      'missed',
      'visited',
      'missed',
      'visited',
      'future',
      'future',
    ])
  })

  it('puts a Sunday last, across a month end', () => {
    expect(weekMarks(['2026-11-01'], '2026-11-01')).toEqual([
      'missed',
      'missed',
      'missed',
      'missed',
      'missed',
      'missed',
      'visited',
    ])
  })
})
