import { museumCards } from './museum'
import { markMilestonesSeen } from './storage/actions'
import { DEFAULT_STATE } from './storage/schema'

const TODAY = '2026-12-04'
const projects = [
  {
    id: 'p1',
    milestones: [
      { id: 'a', date: '2023-06-19' },
      { id: 'b', date: '2026-01-17' },
      { id: 'c', date: '2027-01-11' },
    ],
  },
  { id: 'p2', milestones: [{ id: 'a', date: '2030-12-31' }] },
  { id: 'p3', milestones: [{ id: 'a', date: '2020-01-01' }] },
]
const state = { ...DEFAULT_STATE, followed: ['p2', 'gone', 'p1', 'p3'] }

describe('museumCards', () => {
  it('lists known followed projects in the order followed', () => {
    expect(museumCards(state, projects, TODAY).map((c) => c.project.id)).toEqual(['p2', 'p1', 'p3'])
  })

  it('gives the next step, or null once every step has passed', () => {
    const [p2, p1, p3] = museumCards(state, projects, TODAY)
    expect(p1.next?.id).toBe('c')
    expect(p2.next?.id).toBe('a')
    expect(p3.next).toBeNull()
  })

  it('lists passed unseen steps, newest first', () => {
    const p1 = museumCards(state, projects, TODAY)[1]
    expect(p1.fresh.map((m) => m.id)).toEqual(['b', 'a'])
  })

  it('leaves out seen steps, per project', () => {
    const seen = markMilestonesSeen(state, [
      { projectId: 'p1', id: 'a' },
      { projectId: 'p1', id: 'b' },
    ])
    const [p2, p1, p3] = museumCards(seen, projects, TODAY)
    expect(p1.fresh).toEqual([])
    expect(p2.fresh).toEqual([])
    expect(p3.fresh.map((m) => m.id)).toEqual(['a'])
  })
})
