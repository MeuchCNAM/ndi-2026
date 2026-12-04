// The wrap player (issue #5): plays a wrap by tap and by keyboard, goes
// back, reaches the last slide, closes, and 404s on a theme with no wrap.
// Behaviour only: colours and sizes are checked by looking (visual-check).
import { expect, type Page, test } from '@playwright/test'

import { getWrap } from '../content'

const wrap = getWrap('oceans')!
const count = wrap.slides.length

const position = (page: Page) => page.getByText(/^Page \d+ sur \d+$/)
const next = (page: Page) => page.getByRole('button', { name: 'Page suivante' })
const previous = (page: Page) => page.getByRole('button', { name: 'Page précédente' })

/** A tap where a thumb would: on the slide, left (back) or right (on). */
async function tap(page: Page, side: 'left' | 'right') {
  const box = (await page.getByRole('main').boundingBox())!
  const x = box.x + box.width * (side === 'left' ? 0.15 : 0.85)
  await page.mouse.click(x, box.y + box.height / 2)
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/wrap/oceans')
  await expect(position(page)).toHaveText(`Page 1 sur ${count}`)
  // Taps and keys before hydration would be lost.
  await page.waitForLoadState('networkidle')
})

test('plays to the last slide by tap, and goes back', async ({ page }) => {
  await expect(previous(page)).toHaveAttribute('aria-disabled', 'true')

  for (let n = 2; n <= count; n++) {
    await tap(page, 'right')
    await expect(position(page)).toHaveText(`Page ${n} sur ${count}`)
  }
  const last = wrap.slides[count - 1]
  if (last.kind === 'recap') {
    await expect(page.getByRole('heading', { name: /^Ta carte / })).toBeVisible()
  }
  await expect(page.locator('[data-testid="progress-segment"][data-done="true"]')).toHaveCount(
    count,
  )

  // The end: going on does nothing.
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true')
  await tap(page, 'right')
  await expect(position(page)).toHaveText(`Page ${count} sur ${count}`)

  await tap(page, 'left')
  await expect(position(page)).toHaveText(`Page ${count - 1} sur ${count}`)
})

test('a tap on the text turns the page too', async ({ page }) => {
  const box = (await page.getByRole('heading', { level: 2 }).boundingBox())!
  await page.mouse.click(box.x + box.width * 0.8, box.y + box.height / 2)
  await expect(position(page)).toHaveText(`Page 2 sur ${count}`)
})

test('plays with the arrow keys', async ({ page }) => {
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(position(page)).toHaveText(`Page 3 sur ${count}`)
  await page.keyboard.press('ArrowLeft')
  await expect(position(page)).toHaveText(`Page 2 sur ${count}`)

  for (let n = 0; n < count + 2; n++) await page.keyboard.press('ArrowRight')
  await expect(position(page)).toHaveText(`Page ${count} sur ${count}`)
})

test('announces each slide to screen readers', async ({ page }) => {
  const live = page.locator('[aria-live="polite"]')
  await expect(live).toContainText('Page 1 sur')
  await page.keyboard.press('ArrowRight')
  await expect(live).toContainText(`Page 2 sur ${count}`)
})

test('reaches the controls from the keyboard, with a visible focus', async ({ page }) => {
  const close = page.getByRole('link', { name: 'Fermer le wrap' })
  for (const control of [close, previous(page), next(page)]) {
    await page.keyboard.press('Tab')
    await expect(control).toBeFocused()
    // The ring is on the control, or on the chevron a tap zone shows on focus.
    const ringed = await control.evaluate((el) =>
      [el, ...el.querySelectorAll('svg')].some(
        (node) =>
          getComputedStyle(node).outlineStyle !== 'none' && getComputedStyle(node).opacity !== '0',
      ),
    )
    expect(ringed).toBe(true)
  }
  await page.keyboard.press('Enter')
  await expect(position(page)).toHaveText(`Page 2 sur ${count}`)
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Enter')
  await expect(position(page)).toHaveText(`Page 1 sur ${count}`)
})

test('closes back home', async ({ page }) => {
  // A returning visitor (#65): with no theme saved, home sends a first visit
  // on to /bienvenue, and once that route was compiled by an earlier spec the
  // bounce beat the URL check, so the test only passed on a cold server.
  await page.evaluate(() =>
    localStorage.setItem(
      'ndi:v1',
      JSON.stringify({ themes: ['oceans'], followed: [], visits: [], seenMilestones: [] }),
    ),
  )
  await page.getByRole('link', { name: 'Fermer le wrap' }).click()
  await expect(page.getByRole('heading', { name: 'Le wrap du jour' })).toBeVisible()
  await expect(page).toHaveURL('/')
})

test('fits a narrow phone without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  for (let n = 0; n < count; n++) {
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, `slide ${n + 1}`).toBeLessThanOrEqual(0)
    await page.keyboard.press('ArrowRight')
  }
})

// A story slide never scrolls (#46): every slide fits, from a small phone to a desktop.
for (const [width, height] of [
  [360, 640],
  [375, 667],
  [390, 844],
  [430, 932],
  [1440, 900],
]) {
  test(`every slide fits one screen at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    const area = page.getByTestId('slide-area')
    for (let n = 1; n <= count; n++) {
      await expect(position(page)).toHaveText(`Page ${n} sur ${count}`)
      // The area doesn't overflow, and neither does the slide inside it (its padding included).
      const [scroll, client, slide, slideClient] = await area.evaluate((el) => {
        const view = el.querySelector('[data-kind]')!
        return [el.scrollHeight, el.clientHeight, view.scrollHeight, view.clientHeight]
      })
      expect(scroll, `slide ${n}`).toBe(client)
      expect(slide, `slide ${n}, inside`).toBe(slideClient)
      await page.keyboard.press('ArrowRight')
    }
  })
}

test('follows a project from its slide, and keeps it after a reload', async ({ page }) => {
  const first = wrap.slides.findIndex((slide) => slide.kind === 'project')
  const slide = wrap.slides[first]
  const projectId = slide.kind === 'project' ? slide.projectId : ''
  for (let n = 0; n < first; n++) await page.keyboard.press('ArrowRight')
  await expect(position(page)).toHaveText(`Page ${first + 1} sur ${count}`)

  const follow = page.getByRole('button', { name: 'Suivre ce projet' })
  await expect(follow).toHaveAttribute('aria-pressed', 'false')
  await follow.click()
  // The tap was the button's: the page didn't turn.
  await expect(position(page)).toHaveText(`Page ${first + 1} sur ${count}`)
  const followed = page.getByRole('button', { name: 'Suivre ce projet' })
  await expect(followed).toHaveAttribute('aria-pressed', 'true')
  const stored = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem('ndi:v1') ?? '{}').followed ?? [])
  expect(await stored()).toEqual([projectId])

  await page.reload()
  await page.waitForLoadState('networkidle')
  for (let n = 0; n < first; n++) await page.keyboard.press('ArrowRight')
  await expect(followed).toHaveAttribute('aria-pressed', 'true')
  await followed.click()
  await expect(follow).toHaveAttribute('aria-pressed', 'false')
  expect(await stored()).toEqual([])
})

// The params are read inside <Suspense> (#57), so the shell is sent before
// the theme is checked: the status stays 200 (Next's streaming), and the
// not-found page arrives with a `noindex`.
test('an unknown theme shows the not-found page', async ({ page }) => {
  await page.goto('/wrap/atlantide')
  await expect(page.getByRole('link', { name: 'Voir tous les wraps' })).toBeVisible()
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached()
})
