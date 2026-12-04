import {
  currentStreak,
  followAt,
  markMilestonesSeen,
  recordVisit,
  setThemes,
  toggleFollow,
  toggleTheme,
} from './actions'
import { DEFAULT_STATE } from './schema'

describe('themes and followed projects', () => {
  it('toggles a theme on, then off', () => {
    const on = toggleTheme(DEFAULT_STATE, 'oceans')
    expect(on.themes).toEqual(['oceans'])
    expect(toggleTheme(on, 'oceans').themes).toEqual([])
  })

  it('keeps the order themes were picked in, without duplicates', () => {
    expect(setThemes(DEFAULT_STATE, ['climat', 'oceans', 'climat']).themes).toEqual([
      'climat',
      'oceans',
    ])
  })

  it('follows and unfollows a project, leaving the others', () => {
    const two = toggleFollow(toggleFollow(DEFAULT_STATE, 'p1'), 'p2')
    expect(two.followed).toEqual(['p1', 'p2'])
    expect(toggleFollow(two, 'p1').followed).toEqual(['p2'])
  })

  it('does not mutate the state it is given', () => {
    toggleTheme(DEFAULT_STATE, 'oceans')
    expect(DEFAULT_STATE.themes).toEqual([])
  })
})

describe('followAt', () => {
  const three = { ...DEFAULT_STATE, followed: ['p1', 'p3'] }
  it('puts a project back at its place', () => {
    expect(followAt(three, 'p2', 1).followed).toEqual(['p1', 'p2', 'p3'])
  })
  it('appends past the end and clamps a negative index', () => {
    expect(followAt(three, 'p2', 9).followed).toEqual(['p1', 'p3', 'p2'])
    expect(followAt(three, 'p2', -1).followed).toEqual(['p2', 'p1', 'p3'])
  })
  it('returns the same object when already followed', () => {
    expect(followAt(three, 'p3', 0)).toBe(three)
  })
})

describe('recordVisit', () => {
  it('adds a day once, keeping visits sorted', () => {
    const state = recordVisit(recordVisit(DEFAULT_STATE, '2026-12-03'), '2026-12-01')
    expect(state.visits).toEqual(['2026-12-01', '2026-12-03'])
  })

  it('returns the same object when the day is already recorded', () => {
    const state = recordVisit(DEFAULT_STATE, '2026-12-03')
    expect(recordVisit(state, '2026-12-03')).toBe(state)
  })
})

describe('markMilestonesSeen', () => {
  it('stores project + milestone keys once', () => {
    const m = { projectId: 'p1', id: 'm1' }
    const state = markMilestonesSeen(DEFAULT_STATE, [m, m])
    expect(state.seenMilestones).toEqual(['p1/m1'])
    expect(markMilestonesSeen(state, [m])).toBe(state)
  })
})

describe('currentStreak', () => {
  it('is 0 with no visits', () => {
    expect(currentStreak([], '2026-12-03')).toBe(0)
  })

  it('counts consecutive days ending today', () => {
    expect(currentStreak(['2026-12-01', '2026-12-02', '2026-12-03'], '2026-12-03')).toBe(3)
  })

  it('counts up to yesterday when today is not recorded yet', () => {
    expect(currentStreak(['2026-12-01', '2026-12-02'], '2026-12-03')).toBe(2)
  })

  it('is 0 when the last visit is older than yesterday', () => {
    expect(currentStreak(['2026-11-30', '2026-12-01'], '2026-12-03')).toBe(0)
  })

  it('stops at a gap', () => {
    expect(currentStreak(['2026-11-29', '2026-12-01', '2026-12-02'], '2026-12-02')).toBe(2)
  })

  it('crosses month and year boundaries', () => {
    expect(currentStreak(['2026-02-27', '2026-02-28', '2026-03-01'], '2026-03-01')).toBe(3)
    expect(currentStreak(['2024-02-28', '2024-02-29', '2024-03-01'], '2024-03-01')).toBe(3)
    expect(currentStreak(['2025-12-30', '2025-12-31', '2026-01-01'], '2026-01-01')).toBe(3)
  })

  it('ignores a visit in the future', () => {
    expect(currentStreak(['2026-12-03', '2026-12-04'], '2026-12-03')).toBe(1)
  })
})
