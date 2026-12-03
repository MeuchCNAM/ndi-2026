// The wrap's ending (#41, #8): the card's image, « Partager ma carte » (the
// Web Share API with the image where the phone can, else a download and the
// copied link, said on screen), and « Wrap suivant » (the user's themes
// first, then the others; none left: home). Reduced motion: final states.
import { expect, type Page, test } from '@playwright/test'

import { catalogue, getWrap } from '../content'
import { nextWrap } from '../lib/next-wrap'

const wrap = getWrap('oceans')!
const count = wrap.slides.length
const written = catalogue.filter((e) => e.wrap).map((e) => ({ id: e.theme.id }))

const share = (page: Page) => page.getByRole('button', { name: 'Partager ma carte' })

/** Opens the wrap on its last slide, with these themes chosen (D-009's stored state). */
async function openEnd(page: Page, themes: string[] = []) {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript((chosen) => {
    window.localStorage.setItem(
      'ndi:v1',
      JSON.stringify({ themes: chosen, followed: [], visits: [], seenMilestones: [] }),
    )
  }, themes)
  await page.goto('/wrap/oceans')
  await page.waitForLoadState('networkidle')
  for (let n = 1; n < count; n++) await page.keyboard.press('ArrowRight')
  await expect(page.getByText(`Page ${count} sur ${count}`)).toBeAttached()
}

test('every written wrap has its card as a PNG', async ({ request }) => {
  for (const { id } of written) {
    const response = await request.get(`/wrap/${id}/carte.png`)
    expect(response.status(), id).toBe(200)
    expect(response.headers()['content-type']).toBe('image/png')
  }
  expect((await request.get('/wrap/atlantide/carte.png')).status()).toBe(404)
})

test('shares the card as an image where the phone can', async ({ page }) => {
  await page.addInitScript(() => {
    const shared: ShareData[] = []
    Object.assign(window, { shared })
    navigator.canShare = (data) => Boolean(data?.files?.length)
    navigator.share = async (data) => void shared.push(data!)
  })
  await openEnd(page)
  await share(page).click()
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { shared: ShareData[] }).shared.length))
    .toBe(1)
  const file = await page.evaluate(() => {
    const [data] = (window as unknown as { shared: ShareData[] }).shared
    return { name: data.files![0].name, type: data.files![0].type }
  })
  expect(file).toEqual({ name: 'ca-marche-oceans.png', type: 'image/png' })
})

test('elsewhere, downloads the card and copies the link, and says so', async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium’s')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.addInitScript(() => {
    navigator.canShare = () => false
  })
  await openEnd(page)
  const download = page.waitForEvent('download')
  await share(page).click()
  expect((await download).suggestedFilename()).toBe('ca-marche-oceans.png')
  await expect(page.getByRole('status')).toHaveText('Carte téléchargée, lien copié.')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/\/wrap\/oceans$/)
})

test('« Wrap suivant » follows the user’s themes, then the others, then home', async ({ page }) => {
  await openEnd(page, ['oceans'])
  const next = nextWrap('oceans', ['oceans'], written)
  await page.getByRole('link', { name: next ? /^Wrap suivant/ : 'Retour à l’accueil' }).click()
  await expect(page).toHaveURL(next ? `/wrap/${next.id}` : '/')
})
