import { wrapOfTheDay } from './wrap-of-the-day'

const entry = (id: string, written = true) => ({ theme: { id }, wrap: written ? { id } : null })

const catalogue = [
  entry('oceans'),
  entry('energie'),
  entry('sante', false),
  entry('nature'),
  entry('climat', false),
]

/** The picks of `count` consecutive days from 2026-12-01. */
const picks = (preferred: string[], count = 10) =>
  Array.from({ length: count }, (_, i) => {
    const day = `2026-12-${String(i + 1).padStart(2, '0')}`
    return wrapOfTheDay(day, preferred, catalogue)?.theme.id
  })

describe('wrapOfTheDay', () => {
  it('gives the same wrap for the same day', () => {
    const a = wrapOfTheDay('2026-12-03', ['oceans', 'nature'], catalogue)
    const b = wrapOfTheDay('2026-12-03', ['oceans', 'nature'], catalogue)
    expect(a).toBeDefined()
    expect(a).toBe(b)
  })

  it('changes from one day to the next when there are two wraps or more', () => {
    const days = picks(['oceans', 'energie', 'nature'])
    for (let i = 1; i < days.length; i++) expect(days[i]).not.toBe(days[i - 1])
    expect(new Set(days)).toEqual(new Set(['oceans', 'energie', 'nature']))
  })

  it('only picks among the preferred themes that have a wrap', () => {
    expect(new Set(picks(['energie', 'sante', 'nature']))).toEqual(new Set(['energie', 'nature']))
    expect(new Set(picks(['nature']))).toEqual(new Set(['nature']))
  })

  it('falls back to every written wrap when no preferred theme has one', () => {
    expect(new Set(picks(['sante', 'climat']))).toEqual(new Set(['oceans', 'energie', 'nature']))
    expect(new Set(picks([]))).toEqual(new Set(['oceans', 'energie', 'nature']))
  })

  it('never returns a theme without a wrap', () => {
    for (const id of picks(['sante'], 40)) expect(['sante', 'climat']).not.toContain(id)
  })

  it('crosses month and year boundaries', () => {
    const preferred = ['oceans', 'energie']
    expect(wrapOfTheDay('2026-12-31', preferred, catalogue)).not.toBe(
      wrapOfTheDay('2027-01-01', preferred, catalogue),
    )
    expect(wrapOfTheDay('2026-02-28', preferred, catalogue)).not.toBe(
      wrapOfTheDay('2026-03-01', preferred, catalogue),
    )
  })

  it('returns undefined only when no wrap is written', () => {
    expect(wrapOfTheDay('2026-12-03', [], [entry('oceans', false)])).toBeUndefined()
  })

  it('still picks a wrap for an unreadable day', () => {
    expect(wrapOfTheDay('n/a', ['nature'], catalogue)?.theme.id).toBe('nature')
  })
})
