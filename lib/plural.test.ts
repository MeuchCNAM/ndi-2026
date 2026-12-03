import { describe, expect, it } from 'vitest'

import { plural } from './plural'

describe('plural', () => {
  it('keeps the singular for 0 and 1, as French does', () => {
    expect(plural(0, 'jour', 'jours')).toBe('jour')
    expect(plural(1, 'jour', 'jours')).toBe('jour')
  })

  it('takes the plural from 2', () => {
    expect(plural(2, 'nouvelle étape', 'nouvelles étapes')).toBe('nouvelles étapes')
    expect(plural(13, 'histoire', 'histoires')).toBe('histoires')
  })
})
