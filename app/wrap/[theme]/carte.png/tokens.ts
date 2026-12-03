// The card image can't use Tailwind classes or CSS variables (Satori draws
// it from inline styles), so it reads the colour tokens from where every
// colour lives, `app/globals.css` (:root), by name. The image then follows
// the palette whenever it changes, and no hex value is written twice.
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

/** `--name: value;` declarations of the :root block, comments dropped. */
export function parseRoot(css: string): Record<string, string> {
  const root = css.match(/:root\s*\{([^}]*)\}/)?.[1] ?? ''
  const tokens: Record<string, string> = {}
  for (const [, name, value] of root
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    tokens[name] = value.trim()
  }
  return tokens
}

/** A token's value, following `var(--other)` aliases. Throws on an unknown name. */
export function resolveToken(tokens: Record<string, string>, name: string): string {
  let value = tokens[name]
  for (let hops = 0; value?.startsWith('var(--') && hops < 8; hops++) {
    value = tokens[value.slice(6, -1)]
  }
  if (!value) throw new Error(`No colour token --${name} in app/globals.css`)
  return value
}

export async function loadTokens(): Promise<(name: string) => string> {
  const tokens = parseRoot(await readFile(join(process.cwd(), 'app/globals.css'), 'utf8'))
  return (name) => resolveToken(tokens, name)
}
