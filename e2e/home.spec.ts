// The design showcase home (issue #2, D-011): what the design base promises
// every screen, checked as behaviour and accessibility. Layout, colours and
// fonts are checked by looking (visual-check), not here.
import { expect, test } from '@playwright/test'

test('reaches every button from the keyboard, with a visible focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  // Within main: the dev server adds its own button to the page.
  const buttons = await page.getByRole('main').getByRole('button').all()
  expect(buttons.length).toBeGreaterThan(0)
  for (const button of buttons) {
    await page.keyboard.press('Tab')
    await expect(button).toBeFocused()
    // The focus ring is a full-strength outline, never removed.
    const outline = await button.evaluate((el) => getComputedStyle(el).outlineStyle)
    expect(outline).not.toBe('none')
  }
})

test('drops the bounce entrance under reduced motion', async ({ page }) => {
  const animation = () =>
    page.getByRole('heading', { level: 1 }).evaluate((el) => getComputedStyle(el).animationName)

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  expect(await animation()).not.toBe('none')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await animation()).toBe('none')
})

test('reflows without horizontal scrolling', async ({ page }) => {
  await page.goto('/')
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
})
