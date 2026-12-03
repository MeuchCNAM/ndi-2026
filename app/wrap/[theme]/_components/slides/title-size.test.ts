import { describe, expect, it } from 'vitest'

import { titleSize } from './title-size'

describe('titleSize', () => {
  it('makes a one-word title card huge', () => {
    expect(titleSize('Océans')).toBe('text-8xl/none')
  })

  it('counts a word glued by a non-breaking space as one', () => {
    expect(titleSize('Et maintenant ?')).toBe('text-5xl/tight')
    expect(titleSize('Alimentation')).toBe('text-5xl/none')
  })

  it('keeps sentences and very long words smaller', () => {
    expect(titleSize('Ce qu’on a réussi en vingt ans')).toBe('text-5xl/tight')
    expect(titleSize('Décarbonisation')).toBe('text-4xl/tight')
  })
})
