// « En savoir plus » (#6), and where keyboard focus goes in the player
// (#42, #59): the panel opens by tap and keyboard, closes by its button,
// Escape and a tap outside, gives focus back to the pill, and nothing inside
// it turns the page; after a page turn from inside a slide focus lands on a
// tap zone; a focused chevron never covers the slide's words.
import { expect, type Page, test } from '@playwright/test'

import { getWrap } from '../content'

const wrap = getWrap('oceans')!
const count = wrap.slides.length
const figureAt = wrap.slides.findIndex((slide) => slide.kind === 'figure' && slide.detail)
const linkedProject = wrap.projects.find((project) => project.link)
const projectAt = wrap.slides.findIndex(
  (slide) => slide.kind === 'project' && slide.projectId === linkedProject?.id,
)

const position = (page: Page) => page.getByText(/^Page \d+ sur \d+$/)
const pill = (page: Page) => page.getByRole('button', { name: 'En savoir plus' })
const panel = (page: Page) => page.getByRole('dialog', { name: 'En savoir plus' })

async function goTo(page: Page, at: number) {
  for (let n = 0; n < at; n++) await page.keyboard.press('ArrowRight')
  await expect(position(page)).toHaveText(`Page ${at + 1} sur ${count}`)
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/wrap/oceans')
  await page.waitForLoadState('networkidle')
})

test.describe('« En savoir plus »', () => {
  test.beforeEach(async ({ page }) => {
    await goTo(page, figureAt)
  })

  test('opens by tap with the context and every source as a link in a new tab', async ({
    page,
  }) => {
    const slide = wrap.slides[figureAt]
    if (slide.kind !== 'figure') return
    await pill(page).click()
    await expect(panel(page)).toBeVisible()
    if (slide.detail) await expect(panel(page)).toContainText(slide.detail)
    for (const source of slide.sources) {
      const link = panel(page).getByRole('link', { name: new RegExp(source.title.slice(0, 30)) })
      await expect(link).toHaveAttribute('href', source.url)
      await expect(link).toHaveAttribute('target', '_blank')
    }
    await expect(position(page)).toHaveText(`Page ${figureAt + 1} sur ${count}`)
  })

  test('closes by Escape, by its button and by a tap outside, giving focus back', async ({
    page,
  }) => {
    const closers = [
      () => page.keyboard.press('Escape'),
      () => panel(page).getByRole('button', { name: 'Fermer' }).click(),
      () => page.mouse.click(20, 20),
    ]
    for (const close of closers) {
      await pill(page).click()
      await expect(panel(page)).toBeVisible()
      await close()
      await expect(panel(page)).toBeHidden()
      await expect(pill(page)).toBeFocused()
      await expect(position(page)).toHaveText(`Page ${figureAt + 1} sur ${count}`)
    }
  })

  test('works from the keyboard, focus trapped inside', async ({ page }) => {
    await pill(page).focus()
    await page.keyboard.press('Enter')
    await expect(panel(page)).toBeVisible()
    for (let n = 0; n < 6; n++) {
      await page.keyboard.press('Tab')
      expect(await panel(page).evaluate((el) => el.contains(document.activeElement))).toBe(true)
    }
    await page.keyboard.press('Escape')
    await expect(pill(page)).toBeFocused()
  })

  test('keys and taps inside it never turn the page', async ({ page }) => {
    await pill(page).click()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowLeft')
    await panel(page).getByRole('heading', { name: 'En savoir plus' }).click()
    const box = (await panel(page).boundingBox())!
    await page.mouse.click(box.x + box.width * 0.9, box.y + box.height - 8)
    await expect(panel(page)).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(position(page)).toHaveText(`Page ${figureAt + 1} sur ${count}`)
    // And the story goes on from there.
    await page.keyboard.press('ArrowRight')
    await expect(position(page)).toHaveText(`Page ${figureAt + 2} sur ${count}`)
  })
})

test('a project’s panel holds its official link', async ({ page }) => {
  test.skip(projectAt < 0, 'no project slide with an official link')
  await goTo(page, projectAt)
  await pill(page).click()
  const link = panel(page).getByRole('link', { name: new RegExp(linkedProject!.link!.label) })
  await expect(link).toHaveAttribute('href', linkedProject!.link!.url)
})

// #59: the link that had focus leaves with its slide.
test('after a page turn from inside a slide, focus lands on the tap zone', async ({ page }) => {
  await goTo(page, figureAt)
  await pill(page).focus()
  await page.keyboard.press('ArrowRight')
  await expect(position(page)).toHaveText(`Page ${figureAt + 2} sur ${count}`)
  await expect(page.getByRole('button', { name: 'Page suivante' })).toBeFocused()

  await page.keyboard.press('ArrowLeft')
  await pill(page).focus()
  await page.keyboard.press('ArrowLeft')
  await expect(position(page)).toHaveText(`Page ${figureAt} sur ${count}`)
  await expect(page.getByRole('button', { name: 'Page précédente' })).toBeFocused()
})

// #42: the keyboard-only chevron sits in the side margin, off the words.
for (const [width, height] of [
  [360, 640],
  [390, 844],
  [1440, 900],
]) {
  test(`a focused chevron covers no text at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    for (let n = 1; n <= count; n++) {
      await expect(position(page)).toHaveText(`Page ${n} sur ${count}`)
      for (const name of ['Page précédente', 'Page suivante']) {
        const zone = page.getByRole('button', { name })
        await zone.focus()
        const covered = await zone.evaluate((button) => {
          const chevron = button.querySelector('svg')!.getBoundingClientRect()
          const slide = document.querySelector('[data-kind]')!
          const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT)
          const range = document.createRange()
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (!node.textContent?.trim()) continue
            // Screen-reader twins (`sr-only`) lay out wide, clipped to 1px.
            if (node.parentElement!.getBoundingClientRect().width <= 1) continue
            range.selectNodeContents(node)
            for (const r of range.getClientRects()) {
              const apart =
                r.right <= chevron.left ||
                r.left >= chevron.right ||
                r.bottom <= chevron.top ||
                r.top >= chevron.bottom
              if (!apart && r.width > 0) return node.textContent
            }
          }
          return null
        })
        expect(covered, `slide ${n}, ${name}`).toBeNull()
      }
      await page.keyboard.press('ArrowRight')
    }
  })
}
