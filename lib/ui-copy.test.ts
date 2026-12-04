/*
 * French typography (D-005) in the interface: content/ has its own test, this
 * one reads every string and JSX text of app/, components/, hooks/ and lib/.
 * It reads the syntax tree, so ternaries and comments aren't mistaken for copy.
 */
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

import ts from 'typescript'

const ROOT = path.resolve(import.meta.dirname, '..')

const sources = ['app', 'components', 'hooks', 'lib'].flatMap((folder) =>
  readdirSync(path.join(ROOT, folder), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file))
    .map((file) => path.join(folder, file)),
)

/** The text of a node, if it can reach the screen. */
function textOf(node: ts.Node): string | undefined {
  if (ts.isJsxText(node)) {
    // JsxText keeps entities as written.
    return node.text.replaceAll('&nbsp;', '\u00a0').replace(/[ \t]*\n[ \t]*/g, '\n')
  }
  if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node)) return node.text
  if (ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) return node.text
  return undefined
}

function copyIn(file: string): string[] {
  const code = readFileSync(path.join(ROOT, file), 'utf8')
  const found: string[] = []
  const visit = (node: ts.Node) => {
    const text = textOf(node)
    if (text) found.push(text)
    ts.forEachChild(node, visit)
  }
  visit(ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true))
  return found
}

const RULES: [RegExp, string][] = [
  [/ [:;!?%»](?=\s|$)/, 'non-breaking space before : ; ! ? % »'],
  [/« /, 'non-breaking space after «'],
  [/\p{L}'\p{L}/u, 'use ’, not a straight apostrophe'],
  [/\p{L}[;!?](?=\s|$)/u, 'a space is missing before ; ! ?'],
  [/\b1er\b/, 'write « 1ᵉʳ » with a superscript'],
  [/\.\.\./, 'write « … » as one character'],
]

describe('the interface copy', () => {
  it('writes French typography', () => {
    const faults = sources.flatMap((file) =>
      copyIn(file).flatMap((text) =>
        RULES.filter(([rule]) => rule.test(text)).map(([, why]) => `${file}: ${why}: ${text}`),
      ),
    )
    expect(faults).toEqual([])
  })
})
