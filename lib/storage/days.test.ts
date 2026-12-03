import { previousDay, toIsoDay } from './days'

describe('days', () => {
  it('formats the local calendar day, zero-padded', () => {
    expect(toIsoDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
    expect(toIsoDay(new Date(2026, 11, 3, 0, 1))).toBe('2026-12-03')
  })

  it('steps back across month, leap-year and year boundaries', () => {
    expect(previousDay('2026-12-03')).toBe('2026-12-02')
    expect(previousDay('2026-03-01')).toBe('2026-02-28')
    expect(previousDay('2024-03-01')).toBe('2024-02-29')
    expect(previousDay('2026-01-01')).toBe('2025-12-31')
  })
})
