import { labelVariants, shortDate, shortName } from './labels'
import { type Mark, place, rowCounts, spread } from './place'

/**
 * Two labels of one row never overlap, and each stays over its dot, inside
 * the axis. With `stems`, no stem to a far row runs through a nearer label
 * (random crowds may cover a dot on both sides, where place() gives that up).
 */
function assertClean(marks: readonly Mark[], width: number, stems = true) {
  const placed = place(marks, width)
  placed.forEach((p, i) => {
    const w = marks[i].widths[p.variant]
    expect(p.left).toBeGreaterThanOrEqual(0)
    expect(p.left + w).toBeLessThanOrEqual(width)
    expect(p.left).toBeLessThanOrEqual(Math.max(marks[i].x, 0))
    expect(p.left + w).toBeGreaterThanOrEqual(Math.min(marks[i].x, width))
    placed.forEach((q, j) => {
      if (j === i || q.row !== p.row) return
      const v = marks[j].widths[q.variant]
      expect(p.left + w <= q.left || q.left + v <= p.left).toBe(true)
    })
    placed.forEach((q, j) => {
      if (!stems || q.row % 2 !== p.row % 2 || q.row <= p.row) return
      const x = marks[j].x
      expect(x < p.left || x > p.left + w).toBe(true)
    })
  })
  return placed
}

describe('place', () => {
  it('keeps far-apart labels long, on the row above the axis', () => {
    const placed = assertClean(
      [
        { x: 50, widths: [120, 60] },
        { x: 500, widths: [120, 60] },
      ],
      700,
    )
    expect(placed).toEqual([
      { row: 0, variant: 0, left: 0 },
      { row: 0, variant: 0, left: 440 },
    ])
  })

  it('puts two labels on one date above and below the axis', () => {
    const placed = assertClean(
      [
        { x: 300, widths: [200, 80] },
        { x: 300, widths: [200, 80] },
      ],
      700,
    )
    expect(placed.map((p) => p.row)).toEqual([0, 1])
    expect(rowCounts(placed)).toEqual({ above: 1, below: 1 })
  })

  it('opens a third row rather than shorten every label', () => {
    const placed = assertClean(
      [
        { x: 100, widths: [300, 60] },
        { x: 150, widths: [300, 60] },
        { x: 310, widths: [300, 60] },
      ],
      700,
    )
    expect(placed.map((p) => p.variant)).toEqual([0, 0, 0])
    expect(rowCounts(placed)).toEqual({ above: 2, below: 1 })
  })

  it('shortens every label rather than open two more rows', () => {
    const placed = assertClean(
      [300, 330, 360, 390].map((x) => ({ x, widths: [200, 40] })),
      700,
    )
    expect(placed.some((p) => p.variant === 1)).toBe(true)
    expect(rowCounts(placed).above + rowCounts(placed).below).toBeLessThanOrEqual(2)
  })

  it('never overlaps, whatever the data', () => {
    let seed = 7
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (let run = 0; run < 200; run++) {
      const width = 300 + random() * 900
      const marks = Array.from({ length: 1 + Math.floor(random() * 10) }, () => ({
        x: random() * width,
        widths: [80 + random() * 200, 40 + random() * 60],
      }))
      assertClean(marks, width, false)
    }
  })
})

it('gives a lone label its long wording back when a crowd was shortened', () => {
  const crowd = [300, 330, 360, 390].map((x) => ({ x, widths: [200, 40] }))
  const placed = assertClean([...crowd, { x: 650, widths: [90, 40] }], 700)
  expect(placed[4].variant).toBe(0)
})

describe('spread', () => {
  it('fans out dots on one date and leaves the others alone', () => {
    expect(spread([100, 300, 300, 300], 700)).toEqual([100, 286, 300, 314])
  })

  it('keeps a fanned-out group on the axis', () => {
    expect(spread([0, 0], 700)).toEqual([0, 14])
  })
})

describe('labels', () => {
  it('cuts a project name to its short form', () => {
    expect(shortName('Mission 300 : l’électricité pour 300 millions d’Africains')).toBe(
      'Mission 300',
    )
    expect(shortName('ITER, le réacteur de fusion')).toBe('ITER')
    expect(shortName('Mission 300\u00a0: l’électricité')).toBe('Mission 300')
  })

  it('shows a deadline as its year and a day as its month', () => {
    expect(shortDate('2030-12-31')).toBe('2030')
    expect(shortDate('2027-01-11')).toBe('janv. 2027')
  })

  it('offers shorter wordings, longest first, each once', () => {
    expect(labelVariants('ITER, le réacteur de fusion', '2034-12-31')).toEqual([
      'ITER · 2034',
      'ITER',
    ])
    expect(labelVariants('Le traité sur la haute mer', '2027-01-11')).toEqual([
      'Le traité sur la haute mer · janv. 2027',
      'Le traité sur… · janv. 2027',
      'Le traité sur…',
      'Le traité…',
    ])
    expect(labelVariants('30 % de l’océan protégé d’ici 2030', '2030-12-31')[0]).toBe(
      '30 % de l’océan protégé d’ici 2030',
    )
  })
})
