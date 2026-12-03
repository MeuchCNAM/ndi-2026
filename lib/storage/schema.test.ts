import { DEFAULT_STATE, parseState, serializeState } from './schema'

describe('parseState', () => {
  it('gives the defaults when nothing is stored', () => {
    expect(parseState(null)).toBe(DEFAULT_STATE)
  })

  it.each(['{not json', '', 'null', '42', '"text"', '[1,2]', 'true'])(
    'gives the defaults for corrupted or foreign JSON %j',
    (raw) => {
      expect(parseState(raw)).toEqual(DEFAULT_STATE)
    },
  )

  it('reads back what serializeState wrote', () => {
    const state = {
      themes: ['oceans', 'energie'],
      followed: ['p1'],
      visits: ['2026-12-01', '2026-12-02'],
      seenMilestones: ['p1/m1'],
    }
    expect(parseState(serializeState(state))).toEqual(state)
  })

  it('drops wrong-typed fields, bad entries, duplicates and unknown keys', () => {
    const raw = JSON.stringify({
      themes: 'oceans',
      followed: ['p1', 2, null, '', 'p1', 'p2'],
      visits: ['2026-12-02', 'yesterday', '2026-12-01', 7],
      seenMilestones: { a: 1 },
      extra: true,
    })
    expect(parseState(raw)).toEqual({
      themes: [],
      followed: ['p1', 'p2'],
      visits: ['2026-12-01', '2026-12-02'],
      seenMilestones: [],
    })
  })

  it('fills fields missing from an older or partial value', () => {
    expect(parseState('{"themes":["sante"]}')).toEqual({ ...DEFAULT_STATE, themes: ['sante'] })
  })
})
