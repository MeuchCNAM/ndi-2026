// The wrap's motion (#41): behaviour only, never how it looks. A forward
// tap during an entrance completes it instead of turning the page; reduced
// motion runs no animation at all; screen readers get final figures only.
import { expect, type Page, test } from '@playwright/test'

import { getWrap } from '../content'

const wrap = getWrap('oceans')!
const count = wrap.slides.length
const firstFigure = wrap.slides.findIndex((s) => s.kind === 'figure')

const position = (page: Page) => page.getByText(/^Page \d+ sur \d+$/)
const player = (page: Page) => page.getByTestId('wrap-player')

/** Entrances still running in the player (CSS animations, not hover transitions). */
const running = (page: Page) =>
  player(page).evaluate(
    (el) =>
      el
        .getAnimations({ subtree: true })
        .filter((a) => a.playState === 'running' && !(a instanceof CSSTransition)).length,
  )

async function open(page: Page) {
  await page.goto('/wrap/oceans')
  await expect(position(page)).toHaveText(`Page 1 sur ${count}`)
  await page.waitForLoadState('networkidle')
  // Hydrated (#65): a key pressed before the player's listener exists is
  // lost, and on a loaded machine `networkidle` comes first. The player's
  // first effect tints the desktop sides (`--backdrop` on <html>): wait for it.
  await expect
    .poll(() => page.evaluate(() => document.documentElement.style.getPropertyValue('--backdrop')))
    .not.toBe('')
}

test.describe('with motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await open(page)
  })

  test('going on during an entrance completes it first', async ({ page }) => {
    await player(page).evaluate((el) =>
      el.getAnimations({ subtree: true }).forEach((a) => a.finish()),
    )
    await page.keyboard.press('ArrowRight')
    await expect(position(page)).toHaveText(`Page 2 sur ${count}`)
    expect(await running(page)).toBeGreaterThan(0)

    await page.keyboard.press('ArrowRight')
    await expect(position(page)).toHaveText(`Page 2 sur ${count}`)
    expect(await running(page)).toBe(0)

    await page.keyboard.press('ArrowRight')
    await expect(position(page)).toHaveText(`Page 3 sur ${count}`)
  })

  // Every variant (#50) a wrap plays, wipes included: each one is completed
  // by a tap, then the next tap turns the page.
  test('every slide arrives, and a tap completes any entrance', async ({ page }) => {
    await player(page).evaluate((el) =>
      el.getAnimations({ subtree: true }).forEach((a) => a.finish()),
    )
    for (let n = 2; n <= count; n++) {
      await page.keyboard.press('ArrowRight')
      await expect(position(page)).toHaveText(`Page ${n} sur ${count}`)
      expect(await running(page), `slide ${n}`).toBeGreaterThan(0)
      await page.keyboard.press('ArrowRight')
      await expect.poll(() => running(page), { message: `slide ${n}` }).toBe(0)
      if (n < count) await expect(position(page)).toHaveText(`Page ${n} sur ${count}`)
    }
  })

  test('going back never waits for the entrance', async ({ page }) => {
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowLeft')
    await expect(position(page)).not.toHaveText(`Page 3 sur ${count}`)
  })
})

test('reduced motion: nothing moves, everything is there at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  for (let n = 1; n <= count; n++) {
    expect(await running(page), `slide ${n}`).toBe(0)
    await page.keyboard.press('ArrowRight')
  }
})

test('screen readers get the final figure, never the rolling digits', async ({ page }) => {
  // The digit strips are in the page either way; reduced motion only saves waiting.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  for (let n = 2; n <= firstFigure + 1; n++) {
    await page.keyboard.press('ArrowRight')
    await expect(position(page)).toHaveText(`Page ${n} sur ${count}`)
  }
  const slide = wrap.slides[firstFigure]
  if (slide.kind !== 'figure') throw new Error('no figure slide')

  const tree = await page.locator('[aria-live="polite"]').ariaSnapshot()
  // The figure is read as one line, as written (the tree shows a space for a non-breaking one)…
  expect(tree).toContain(`paragraph: ${slide.value.replaceAll('\u00a0', ' ')}\n`)
  // …and no strip of digits (« 0123456789 ») reaches it.
  expect(tree).not.toMatch(/0123/)
})
