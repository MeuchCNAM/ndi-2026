// Photographs and official links in a wrap (#52, D-017): a photo slide shows
// its picture with its alt text and a credit linked to the file's page; an
// official link opens in a new tab, and tapping it never turns the page.
import { expect, type Page, test } from '@playwright/test'

import { getWrap } from '../content'

const wrap = getWrap('oceans')!
const count = wrap.slides.length
const photoAt = wrap.slides.findIndex((slide) => slide.kind === 'photo')
const photo = wrap.slides[photoAt]

const position = (page: Page) => page.getByText(/^Page \d+ sur \d+$/)

test.beforeEach(async ({ page }) => {
  test.skip(photo?.kind !== 'photo', 'the Océans wrap has no photo slide')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/wrap/oceans')
  await page.waitForLoadState('networkidle')
  for (let n = 0; n < photoAt; n++) await page.keyboard.press('ArrowRight')
  await expect(position(page)).toHaveText(`Page ${photoAt + 1} sur ${count}`)
})

test('shows the photograph with its alt text and its credit', async ({ page }) => {
  if (photo?.kind !== 'photo') return
  await expect(page.getByRole('img', { name: photo.image.alt })).toBeVisible()
  const credit = page.getByRole('link', { name: new RegExp(`^Photo.*${photo.image.licence}`) })
  await expect(credit).toHaveAttribute('href', photo.image.sourceUrl)
  await expect(credit).toHaveAttribute('target', '_blank')
})

test('opens the official page in a new tab, without turning the page', async ({ page }) => {
  if (photo?.kind !== 'photo' || !photo.link) return
  const link = page.getByRole('link', { name: new RegExp(photo.link.label) })
  await expect(link).toHaveAttribute('href', photo.link.url)
  await expect(link).toHaveAttribute('rel', /noopener/)
  // The new tab is not loaded: the network is not ours to test.
  await page
    .context()
    .route('**/*', (route) =>
      route.request().url().startsWith(photo.link!.url) ? route.abort() : route.continue(),
    )
  await link.click()
  await expect(position(page)).toHaveText(`Page ${photoAt + 1} sur ${count}`)
})
