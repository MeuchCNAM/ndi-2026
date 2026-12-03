import { describe, expect, it } from 'vitest'

import { museumCounts } from './museum-counts'
import { DEFAULT_STATE } from './storage/schema'

const projects = [
  {
    id: 'traite',
    milestones: [
      { id: 'adoption', date: '2023-06-19' },
      { id: 'vigueur', date: '2026-01-17' },
      { id: 'cop1', date: '2027-01-11' },
    ],
  },
  { id: 'peche', milestones: [{ id: 'vigueur', date: '2025-09-15' }] },
]

describe('museumCounts', () => {
  it('is zero when nothing is followed', () => {
    expect(museumCounts(DEFAULT_STATE, projects, '2026-12-03')).toEqual({
      followed: 0,
      newSteps: 0,
    })
  })

  it('counts the passed, unseen steps of followed projects only', () => {
    const state = { ...DEFAULT_STATE, followed: ['traite'], seenMilestones: ['traite/adoption'] }
    expect(museumCounts(state, projects, '2026-12-03')).toEqual({ followed: 1, newSteps: 1 })
  })

  it('counts a step dated today, not one still to come', () => {
    const state = { ...DEFAULT_STATE, followed: ['traite'] }
    expect(museumCounts(state, projects, '2026-01-17').newSteps).toBe(2)
    expect(museumCounts(state, projects, '2026-01-16').newSteps).toBe(1)
  })

  it('ignores a followed id the content no longer has', () => {
    const state = { ...DEFAULT_STATE, followed: ['traite', 'gone'] }
    expect(museumCounts(state, projects, '2026-12-03').followed).toBe(1)
  })
})
