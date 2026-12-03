import { describe, expect, it } from 'vitest'

import { rollFrom, rollParts } from './roll-digits'

const last = (strip: string[]) => strip.at(-1)

describe('rollParts', () => {
  it('ends every strip on the real digit, and keeps the rest as text', () => {
    const parts = rollParts('35,5 %')
    expect(parts.map((p) => (p.kind === 'digit' ? last(p.strip) : p.text))).toEqual([
      '3',
      '5',
      ',',
      '5',
      ' %',
    ])
  })

  it('rolls from 0, the last digit one more turn', () => {
    const [tens, units] = rollParts('93')
    expect(tens).toEqual({ kind: 'digit', strip: '0123456789'.split(''), column: 0 })
    expect(units).toMatchObject({ column: 1 })
    expect(units.kind === 'digit' && units.strip).toHaveLength(14)
  })

  it('rolls a year from 2006, without extra turns', () => {
    const strips = rollParts('2025').map((p) => (p.kind === 'digit' ? p.strip.join('') : ''))
    expect(strips).toEqual(['2', '0', '012', '6789012345'])
  })

  it('handles fractions and signs', () => {
    expect(rollParts('2/3').map((p) => p.kind)).toEqual(['digit', 'text', 'digit'])
    expect(rollParts('+28 %')[0]).toEqual({ kind: 'text', text: '+' })
  })
})

describe('rollFrom', () => {
  it('puts the first digit in the window', () => {
    expect(rollFrom(1)).toBe('0.000%')
    expect(rollFrom(10)).toBe('90.000%')
  })
})
