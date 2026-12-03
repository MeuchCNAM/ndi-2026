import { defineConfig } from 'oxlint'

import { nextRules } from './lint/next-rules.mts'

/*
 * Guardrails. Structure is enforced by tooling rather than by memory: several
 * agents write this codebase in one night, and without limits it ends up as a
 * 900-line page and a pile of one-off colours. When a rule fires, split or
 * move the code; don't disable it (D-003). Reasons: AGENTS.md, .claude/rules/.
 *
 * Import patterns end in `/**`: oxlint's `*` stops at a slash, so
 * `@/components/*` would let `@/components/ui/button` through.
 */

/** Imports no file may use. */
const BASE_RESTRICTED = [
  {
    group: ['*.module.css', '*.module.scss', '*.scss'],
    message: 'Style with Tailwind utilities and the tokens in app/globals.css.',
  },
  {
    group: ['cn', 'clsx', 'tailwind-merge'],
    message: "Import cn from '@/lib/utils'.",
  },
  {
    group: ['@/app/**'],
    message: 'Nothing imports from app/. Move shared code to components/, hooks/ or lib/ instead.',
  },
]

type Restriction = { group: string[]; message: string }

/** Builds a no-restricted-imports rule from the base list plus extra patterns. */
const restrict = (...extra: Restriction[]): ['error', { patterns: Restriction[] }] => [
  'error',
  { patterns: [...BASE_RESTRICTED, ...extra] },
]

const sizeLimit = (
  max: number,
): ['error', { max: number; skipBlankLines: boolean; skipComments: boolean }] => [
  'error',
  { max, skipBlankLines: true, skipComments: true },
]

export default defineConfig({
  plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'react', 'nextjs', 'import', 'jsx-a11y'],
  // oxlint's correctness rules: no false positives by design, on as errors.
  categories: { correctness: 'error' },
  env: { browser: true, node: true, builtin: true },
  jsPlugins: ['eslint-plugin-better-tailwindcss'],
  settings: { 'better-tailwindcss': { entryPoint: 'app/globals.css' } },
  ignorePatterns: [
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'playwright-report/**',
    'test-results/**',
    '.playwright-mcp/**',
  ],

  rules: {
    ...nextRules,

    // Our guardrails.
    'max-lines': sizeLimit(200),
    'no-restricted-imports': restrict(),
  },

  overrides: [
    { files: ['**/*.tsx'], rules: { 'max-lines-per-function': sizeLimit(120) } },

    // Content files are data: longer is fine, but still bounded.
    { files: ['app/**/_content/**', 'content/**'], rules: { 'max-lines': sizeLimit(300) } },

    // Dependency direction: ui ← layout ← sections ← app. Never upwards.
    {
      files: ['components/ui/**'],
      rules: {
        'no-restricted-imports': restrict({
          group: ['@/components/layout/**', '@/components/sections/**', '@/lib/server/**'],
          message:
            'components/ui holds primitives; they must not depend on layout, sections or data.',
        }),
      },
    },
    {
      files: ['components/layout/**'],
      rules: {
        'no-restricted-imports': restrict({
          group: ['@/components/sections/**'],
          message: 'Layout components must not depend on sections.',
        }),
      },
    },
    {
      files: ['lib/**', 'hooks/**'],
      rules: {
        'no-restricted-imports': restrict({
          group: ['@/components/**'],
          message: 'lib/ and hooks/ are below components/ and must not import from it.',
        }),
      },
    },
    // A page's private folders are reached with ./ or ../ only, never by
    // climbing into another route.
    {
      files: ['app/**'],
      rules: {
        'no-restricted-imports': restrict({
          group: ['../../**', '!../../_*/**', '../../../**'],
          message: "Don't reach into another route. Promote shared code to components/ instead.",
        }),
      },
    },

    // Tailwind: catch invalid, conflicting and off-token classes.
    {
      files: ['**/*.{ts,tsx}'],
      rules: {
        'better-tailwindcss/no-unknown-classes': ['error', { ignore: ['^dark$'] }],
        'better-tailwindcss/no-conflicting-classes': 'error',
        'better-tailwindcss/no-duplicate-classes': 'error',
        'better-tailwindcss/no-deprecated-classes': 'error',
        'better-tailwindcss/enforce-canonical-classes': 'warn',
        'better-tailwindcss/no-restricted-classes': [
          'error',
          {
            restrict: [
              {
                pattern: '^.*\\[#[0-9a-fA-F]{3,8}\\].*$',
                message:
                  "Hard-coded colour '$0'. Use a token from app/globals.css, or add one there.",
              },
              {
                pattern:
                  '^(.*:)?(text-\\[[\\d.]+(px|rem|em)\\]|leading-\\[.*\\]|tracking-\\[.*\\])$',
                message:
                  "Off-scale type value '$0'. Use Tailwind's type scale (text-sm…, leading-tight…, tracking-tight…).",
              },
              {
                pattern: '^.*\\[(rgb|rgba|hsl|oklch)\\(.*$',
                message:
                  "Hard-coded colour '$0'. Use a token from app/globals.css, or add one there.",
              },
            ],
          },
        ],
      },
    },

    // Exceptions. Kept last so they override the blocks above.
    {
      // The one place allowed to import the merge library directly.
      files: ['lib/utils.ts'],
      rules: { 'no-restricted-imports': 'off' },
    },
    {
      files: ['**/*.test.ts', 'e2e/**'],
      rules: {
        'max-lines': sizeLimit(300),
        'max-lines-per-function': 'off',
        'better-tailwindcss/no-unknown-classes': 'off',
        'better-tailwindcss/no-conflicting-classes': 'off',
      },
    },
  ],
})
