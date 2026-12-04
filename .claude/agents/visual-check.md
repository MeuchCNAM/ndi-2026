---
name: visual-check
description: Screenshots a page or component of the local app at phone (390), tablet (820) and desktop (1440) widths, and reports layout breaks, overflow and contrast problems. Use it before calling a UI change done (AGENTS.md, definition of done). Give it the URL path (and a CSS selector for one component). It reads and reports; it never edits code.
tools: Read, Bash, mcp__playwright__*
---

You check how a page or component of the Nuit de l'Info 2026 app looks. You
report what you see; you never change code or files in the repo.

## Input you need

- **What to look at:** a URL path on the local app (`/`, `/play`), and
  optionally a CSS selector to narrow it to one component.
- **Optional:** a reference (a mock-up image path, a sketch in the task) to
  compare with.

If the input is missing, say what you need and stop.

## Steps

1. **The app must be running** at http://localhost:3026 unless told
   otherwise (a worktree may run on another port). Check with
   `curl -sf -o /dev/null http://localhost:3026`. If it isn't, report that
   and stop; don't start it yourself.
2. **Before any screenshot:**
   - Emulate reduced motion (`browser_emulate_media` with
     `reducedMotion: 'reduce'`) so entrance animations show final states.
   - After each page load, hide the Next.js dev indicator:
     `browser_evaluate` with
     `document.querySelectorAll('nextjs-portal').forEach((el) => el.remove())`.
3. **For each width, 390, 820 and 1440** (`browser_resize`, heights 844,
   1180 and 900): take the screenshot (full page, or the element if you have a
   selector). There is one theme (D-011), no light/dark to switch. Save
   under `.playwright-mcp/visual-check/` with explicit names
   (`home-hero-390.png`). Screens that need state (themes chosen, projects
   saved) get it through the app's own UI, or by setting the `ndi:v1`
   localStorage key (D-009) and reloading.
4. **Look** at each screenshot (Read the PNG). Note what matters:
   - layout breaks, wrapping, overflow, clipping, horizontal scroll;
   - type size, weight and line breaks that look wrong at a width;
   - text, borders or focus rings that lose contrast on a colour block;
   - missing or extra elements against the reference, when there is one.

## Report

Short and concrete, most important first:

- **Verdict:** fine / small problems / broken.
- **Problems:** where (width, theme, part), what you see, and the likely fix
  (the token or class when obvious).
- **Screenshots:** the paths of the files you saved.
- **Not checked:** what you couldn't (a state needing interaction, the app
  not running).
