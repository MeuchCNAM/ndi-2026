import { catalogue, getProject, getWrap, themes } from '.'

describe('themes', () => {
  it('lists the eight themes once each, Océans first', () => {
    const ids = themes.map((theme) => theme.id)
    expect(ids).toHaveLength(8)
    expect(new Set(ids).size).toBe(8)
    expect(ids[0]).toBe('oceans')
  })
})

describe('catalogue', () => {
  it('has every theme in order, with its wrap or null when not written yet', () => {
    expect(catalogue.map((entry) => entry.theme)).toEqual(themes)
    for (const { theme, wrap } of catalogue) {
      expect(wrap === null || wrap.theme === theme.id).toBe(true)
    }
  })
})

describe('getWrap', () => {
  it('finds a written wrap by theme id', () => {
    expect(getWrap('oceans')?.theme).toBe('oceans')
  })

  it('returns undefined for an unknown id', () => {
    expect(getWrap('atlantide')).toBeUndefined()
  })

  it('returns undefined for a theme listed as coming soon', () => {
    const comingSoon = catalogue.find((entry) => entry.wrap === null)
    if (comingSoon) expect(getWrap(comingSoon.theme.id)).toBeUndefined()
  })
})

describe('getProject', () => {
  it('finds a project of any wrap by id', () => {
    expect(getProject('traite-haute-mer')?.theme).toBe('oceans')
  })

  it('returns undefined for an unknown id', () => {
    expect(getProject('atlantide')).toBeUndefined()
  })
})
