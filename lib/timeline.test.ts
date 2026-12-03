import { describe, expect, it } from 'vitest'

import { calendarPage, countdown, dayLabel, timeline } from './timeline'

const TODAY = '2026-12-03'
const m = (date: string) => ({ id: date, date })

describe('countdown', () => {
  it('says today and tomorrow in words', () => {
    expect(countdown('2026-12-03', TODAY)).toBe('aujourd’hui')
    expect(countdown('2026-12-04', TODAY)).toBe('demain')
  })

  it('counts calendar days, across months and years', () => {
    expect(countdown('2027-01-11', TODAY)).toBe('dans 39 jours')
    expect(countdown('2026-12-05', TODAY)).toBe('dans 2 jours')
  })

  it('counts in months past two months, in years past three years', () => {
    expect(countdown('2027-02-01', TODAY)).toBe('dans 60 jours')
    expect(countdown('2027-02-02', TODAY)).toBe('dans 2 mois')
    expect(countdown('2027-05-11', TODAY)).toBe('dans 5 mois')
    expect(countdown('2029-09-15', TODAY)).toBe('dans 33 mois')
    expect(countdown('2031-06-01', TODAY)).toBe('dans 4 ans')
  })

  it('counts years, not days, to a deadline-only date', () => {
    expect(countdown('2030-12-31', TODAY)).toBe('d’ici 4 ans')
    expect(countdown('2027-12-31', TODAY)).toBe('d’ici un an')
    expect(countdown('2026-12-31', '2026-06-01')).toBe('d’ici la fin de l’année')
  })

  it('still says tomorrow on a 30 December', () => {
    expect(countdown('2026-12-31', '2026-12-30')).toBe('demain')
  })
})

describe('dayLabel', () => {
  it('writes the day in full', () => {
    expect(dayLabel('2023-06-19', true)).toBe('19 juin 2023')
    expect(dayLabel('2027-01-01')).toBe('1er janvier 2027')
    expect(dayLabel('2026-05-11')).toBe('11 mai 2026')
  })

  it('shows a deadline as its year', () => {
    expect(dayLabel('2030-12-31')).toBe('d’ici fin 2030')
    expect(dayLabel('2025-12-31', true)).toBe('fin 2025')
  })
})

describe('calendarPage', () => {
  it('has the short month and year on the band, the day big', () => {
    expect(calendarPage('2027-01-11')).toEqual({ band: 'janv. 2027', big: '11' })
    expect(calendarPage('2026-05-01')).toEqual({ band: 'mai 2026', big: '1' })
  })

  it('shows the year big for a deadline', () => {
    expect(calendarPage('2030-12-31')).toEqual({ band: 'fin', big: '2030' })
  })
})

const shape = (items: ReturnType<typeof timeline>['items']) =>
  items.map((i) => (i.kind === 'more' ? `+${i.count}` : `${i.milestone.date}:${i.state}`))

describe('timeline', () => {
  it('sorts the steps and marks passed, next and later', () => {
    const { items, next } = timeline([m('2030-12-31'), m('2023-06-19'), m('2027-01-11')], TODAY)
    expect(shape(items)).toEqual(['2023-06-19:passed', '2027-01-11:next', '2030-12-31:later'])
    expect(next?.date).toBe('2027-01-11')
  })

  it('makes a step dated today the next one', () => {
    expect(timeline([m('2020-01-01'), m(TODAY)], TODAY).next?.date).toBe(TODAY)
  })

  it('has no next step once all have passed', () => {
    const { items, next } = timeline([m('2020-01-01'), m('2021-01-01')], TODAY)
    expect(next).toBeNull()
    expect(shape(items)).toEqual(['2020-01-01:passed', '2021-01-01:passed'])
  })

  it('shows up to 4 steps in full', () => {
    const four = ['2020-01-01', '2021-01-01', '2027-01-01', '2028-01-01'].map(m)
    expect(timeline(four, TODAY).items).toHaveLength(4)
  })

  it('past 4, keeps the last passed, the next and one after', () => {
    const six = ['2020-01-01', '2021-01-01', '2022-01-01', '2027-01-01', '2028-01-01', '2029-01-01']
    expect(shape(timeline(six.map(m), TODAY).items)).toEqual([
      '+2',
      '2022-01-01:passed',
      '2027-01-01:next',
      '2028-01-01:later',
      '+1',
    ])
  })

  it('past 4, fills the window at either end', () => {
    const future = ['2027-01-01', '2028-01-01', '2029-01-01', '2029-06-01', '2030-01-01']
    expect(shape(timeline(future.map(m), TODAY).items)).toEqual([
      '2027-01-01:next',
      '2028-01-01:later',
      '2029-01-01:later',
      '+2',
    ])
    const past = ['2019-01-01', '2020-01-01', '2021-01-01', '2022-01-01', '2023-01-01']
    expect(shape(timeline(past.map(m), TODAY).items)).toEqual([
      '+2',
      '2021-01-01:passed',
      '2022-01-01:passed',
      '2023-01-01:passed',
    ])
  })
})
