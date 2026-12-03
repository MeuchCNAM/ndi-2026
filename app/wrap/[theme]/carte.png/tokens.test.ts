import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { parseRoot, resolveToken } from './tokens'

const css = `
:root {
  --ink: #2a1f4d; /* text */
  --pink: #ffc4dc;
  --pink-foreground: var(--ink);
  --chart-1: var(--pink-foreground);
}
.x { --ink: red; }
`

describe('card tokens', () => {
  it('reads :root values, without comments, following aliases', () => {
    const tokens = parseRoot(css)
    expect(resolveToken(tokens, 'ink')).toBe('#2a1f4d')
    expect(resolveToken(tokens, 'chart-1')).toBe('#2a1f4d')
  })

  it('throws on a token that does not exist', () => {
    expect(() => resolveToken(parseRoot(css), 'lime')).toThrow(/--lime/)
  })

  it('finds every colour the card uses in the real globals.css', () => {
    const tokens = parseRoot(readFileSync('app/globals.css', 'utf8'))
    for (const name of ['ink', 'on-ink', 'pop', 'paper', 'theme-oceans', 'theme-foreground']) {
      expect(resolveToken(tokens, name)).toMatch(/^#[\da-f]{6}$/i)
    }
  })
})
