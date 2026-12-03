---
paths:
  - '**/*.tsx'
  - 'app/globals.css'
  - 'content/**'
---

# Taste: the design-taste-frontend skill, in scope (D-014)

Every UI or content change loads the skill `design-taste-frontend`
(`.claude/skills/design-taste-frontend/`) and applies its taste to our
screens. It was written for marketing websites; this app is a full-screen
story player in a phone column, so only part of it applies. **The subject
(`docs/subject.md`) and D-011 (with D-015, the team's palette) win every clash.**

## Apply (read these references)

- **Copy** (`copy.md`, `copy-voice.md`, `copy-tells.md`, `copy-moves.md`):
  plain words that name things, one fact per line, no filler or hype
  (« révolutionnaire », « incroyable », « découvrez »), no virtue words, no
  invented specifics, no process talk (« ici, tu trouveras… »), microcopy
  written in the same voice (errors, empty states, confirmations). French,
  with its typography (D-005). Buttons are a verb and what you get
  (« Suivre ce projet », « Lancer le wrap »).
- **Motion** (`motion.md`): every button, link and card answers the pointer
  and the tap: hover steps (fine pointer only), press sinks 1px and scales
  .985, focus shows at once. Transform and opacity only; never animate
  width, height or margins. Nothing fades in on scroll. Everything rests
  under reduced motion, nothing stays hidden.
- **One system** (`system.md`, `cards.md`): one button pair, one card style,
  one radius scale, two boxes deep at most; 44px tap targets with 8px
  between them; text contrast; focus ring 2px, visible on every colour block.
- **Speed** (`perf.md`): no layout shift, light images.

## Our subject overrides it

| The skill says                                                                         | Here                                                                                                                                                                                                           |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Never violet or lavender                                                               | The lavender family stays, as `lilac` and the lilac ground of Aube pastel (D-015)                                                                                                                              |
| No bounce, no overshoot                                                                | Wrapped entrances bounce (« qui rebondissent »), `motion-safe:` only                                                                                                                                           |
| No strip of figures                                                                    | The recap is 3 figures (subject); a figure slide is one huge number                                                                                                                                            |
| No questions as headlines, no "Learn more"                                             | « Qu’est-ce qui te fait vibrer ? », « Et maintenant ? », « En savoir plus » are the subject's words                                                                                                            |
| Figures only from the brief                                                            | Figures from sources we opened, every one cited (D-010)                                                                                                                                                        |
| Hero, one section per screen, nav, footer, photographs, effects, scenes, dealt moments | None: our screens are the player, home, onboarding, Mon musée, in the phone column; flat colour blocks. Photographs only per D-017: real, openly licensed, credited, words on a solid band, never on the photo |
| Its `system.css` kit, `starter.html`, static export                                    | Our stack: Tailwind tokens in `app/globals.css`, shadcn, Next.js as is                                                                                                                                         |
| Its `<html data-*>` and meta declarations                                              | None                                                                                                                                                                                                           |

## Never

Run its scripts (gate, dealers, `photos.mjs`, `icons.mjs`, checks): its
`assets/` and `scripts/` were removed from this repo on purpose (D-014).
Our checks are `pnpm check`, the `visual-check` and `ux-review` subagents,
and Playwright.
