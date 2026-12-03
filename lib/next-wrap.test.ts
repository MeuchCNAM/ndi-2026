import { describe, expect, it } from 'vitest'

import { nextWrap } from './next-wrap'

const written = ['oceans', 'energie', 'sante', 'nature'].map((id) => ({ id }))

describe('nextWrap', () => {
  it('goes to the next preferred theme first', () => {
    expect(nextWrap('oceans', ['oceans', 'nature'], written)?.id).toBe('nature')
  })

  it('then to the other wraps, in catalogue order', () => {
    expect(nextWrap('nature', ['oceans', 'nature'], written)?.id).toBe('energie')
    expect(nextWrap('energie', ['oceans', 'nature'], written)?.id).toBe('sante')
  })

  it('follows the catalogue when no theme is preferred', () => {
    expect(nextWrap('oceans', [], written)?.id).toBe('energie')
  })

  it('has nothing left after the last one', () => {
    expect(nextWrap('sante', ['oceans', 'nature'], written)).toBeUndefined()
    expect(nextWrap('oceans', [], [{ id: 'oceans' }])).toBeUndefined()
  })

  it('starts from the top for a wrap not in the list', () => {
    expect(nextWrap('villes', ['nature'], written)?.id).toBe('nature')
  })
})
