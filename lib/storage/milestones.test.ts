import { followAt, markMilestonesSeen } from './actions'
import { newMilestones } from './milestones'
import { DEFAULT_STATE } from './schema'

const TODAY = '2026-12-03'

const projects = [
  {
    id: 'p1',
    milestones: [
      { id: 'm1', date: '2025-06-01' },
      { id: 'm2', date: '2026-12-03' },
      { id: 'm3', date: '2027-01-01' },
    ],
  },
  { id: 'p2', milestones: [{ id: 'm1', date: '2024-01-15T10:00:00Z' }] },
]

// `followAt` follows without marking anything seen.
const followingP1 = followAt(DEFAULT_STATE, 'p1', 0)

describe('newMilestones', () => {
  it('lists passed milestones (today included) of followed projects only', () => {
    expect(newMilestones(followingP1, projects, TODAY)).toEqual([
      { projectId: 'p1', id: 'm1', date: '2025-06-01' },
      { projectId: 'p1', id: 'm2', date: '2026-12-03' },
    ])
  })

  it('leaves out milestones already seen', () => {
    const seen = markMilestonesSeen(followingP1, [{ projectId: 'p1', id: 'm1' }])
    expect(newMilestones(seen, projects, TODAY).map((m) => m.id)).toEqual(['m2'])
  })

  it('tells apart milestones with the same id in different projects', () => {
    const both = followAt(markMilestonesSeen(followingP1, [{ projectId: 'p1', id: 'm1' }]), 'p2', 1)
    expect(newMilestones(both, projects, TODAY)).toContainEqual(
      expect.objectContaining({ projectId: 'p2', id: 'm1' }),
    )
  })

  it('sorts oldest first and reads full ISO timestamps by their day', () => {
    const both = followAt(followingP1, 'p2', 1)
    expect(newMilestones(both, projects, TODAY).map((m) => m.projectId)).toEqual(['p2', 'p1', 'p1'])
  })

  it('ignores followed ids the content does not know', () => {
    const unknown = followAt(DEFAULT_STATE, 'gone', 0)
    expect(newMilestones(unknown, projects, TODAY)).toEqual([])
  })
})
