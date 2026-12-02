---
paths:
  - 'e2e/**'
  - '**/*.test.ts'
  - 'playwright.config.ts'
  - 'vitest.config.mts'
---

# Tests

- **Vitest** (`*.test.ts` next to the file it tests) for pure logic: `lib/`,
  Server Actions' validation, data mapping, game/scoring rules. Mock `fetch`;
  never hit the network.
- **Playwright** (`e2e/<page>.spec.ts`) for **user-visible behaviour and
  accessibility only**: the main flow works end to end, forms submit and show
  errors, dialogs open, close and return focus, keyboard-only use works.
  These survive a redesign at 4 a.m.
- **Never** assert layout or copy in e2e: no widths, positions, colours or
  marketing text. Check those by looking at the page, not with tests.
- One spec file per page; split by concern when it grows.
- Select by role and text (`getByRole('button', { name: 'Envoyer' })`), then
  by `data-testid`. Never by class name.
- Animations: emulate `reducedMotion: 'reduce'` to get final states, rather
  than waiting with timeouts.
