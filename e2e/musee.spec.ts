// Mon musée (#11): the followed projects as cards, the empty state, the
// « Nouvelle étape » badge (seen once the card is opened, D-009) and its dot
// in the nav, unfollowing with undo. Behaviour only: how the cards look is
// checked by looking.
import { expect, test, type Page } from '@playwright/test'

import { getProject, getWrap } from '../content'

const treaty = getProject('traite-haute-mer')!
const thirty = getProject('trente-pour-cent-ocean')!
const nav = (page: Page) => page.getByRole('navigation', { name: 'Navigation principale' })
const card = (page: Page, name: string) => page.getByRole('article', { name })
const stored = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem('ndi:v1') ?? '{}'))

/** Seeds the saved state (D-009) on the test's first load only. */
async function seed(page: Page, followed: string[], seenMilestones: string[] = []) {
  await page.addInitScript(
    ({ followed, seenMilestones }) => {
      if (sessionStorage.getItem('seeded')) return
      sessionStorage.setItem('seeded', '1')
      localStorage.setItem(
        'ndi:v1',
        JSON.stringify({ themes: ['oceans'], followed, visits: [], seenMilestones }),
      )
    },
    { followed, seenMilestones },
  )
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
})

test('sends to today’s wrap when nothing is followed', async ({ page }) => {
  await seed(page, [])
  await page.goto('/musee')
  await expect(page.getByRole('heading', { name: 'Suis un projet depuis un wrap' })).toBeVisible()
  const launch = page.getByRole('link', { name: /Lancer le wrap du jour/ })
  await expect(launch).toHaveAttribute('href', '/wrap/oceans')
  await expect(page.getByRole('article')).toHaveCount(0)
})

test('shows a project followed from a wrap', async ({ page }) => {
  await seed(page, [])
  const wrap = getWrap('oceans')!
  const first = wrap.slides.findIndex((slide) => slide.kind === 'project')
  const slide = wrap.slides[first]
  const project = getProject(slide.kind === 'project' ? slide.projectId : '')!
  await page.goto('/wrap/oceans')
  await page.waitForLoadState('networkidle')
  for (let n = 0; n < first; n++) await page.keyboard.press('ArrowRight')
  await page.getByRole('button', { name: 'Suivre ce projet' }).click()
  await expect(page.getByRole('button', { name: 'Suivre ce projet' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  await page.goto('/musee')
  const followed = card(page, project.name)
  await expect(followed).toBeVisible()
  await expect(followed.getByRole('button', { name: 'Ne plus suivre' })).toBeVisible()
  // Steps that passed before the follow aren't news (D-009).
  await expect(page.getByTestId('musee-badge')).toHaveCount(0)
  await expect(nav(page).getByRole('link', { name: /Mon musée/ })).toHaveAttribute(
    'aria-current',
    'page',
  )
})

test('marks new steps seen once the card is opened', async ({ page }) => {
  // The treaty's 2023 and 2026 steps have passed, and haven't been seen.
  await seed(page, [treaty.id])
  await page.goto('/musee')
  const treatyCard = card(page, treaty.name)
  await expect(treatyCard.getByText(/nouvelles? étapes?/i).first()).toBeVisible()
  await expect(nav(page).getByRole('link', { name: /Nouvelle étape dans Mon musée/ })).toBeVisible()

  const open = treatyCard.getByRole('button', { name: 'Voir les étapes' })
  await open.click()
  await expect(treatyCard.getByRole('button', { name: 'Masquer' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  await expect(treatyCard.getByRole('list', { name: 'Les étapes du projet' })).toBeVisible()
  await expect(page.getByTestId('musee-badge')).toHaveCount(0)
  expect((await stored(page)).seenMilestones).toEqual(
    expect.arrayContaining([
      'traite-haute-mer/traite-haute-mer-adoption',
      'traite-haute-mer/traite-haute-mer-vigueur',
    ]),
  )

  await page.reload()
  await expect(card(page, treaty.name)).toBeVisible()
  await expect(card(page, treaty.name).getByText(/nouvelles? étapes?/i)).toHaveCount(0)
  await expect(page.getByTestId('musee-badge')).toHaveCount(0)
})

test('unfollows a project, and puts it back in its place on undo', async ({ page }) => {
  await seed(page, [treaty.id, thirty.id])
  await page.goto('/musee')
  await card(page, treaty.name).getByRole('button', { name: 'Ne plus suivre' }).click()

  await expect(card(page, treaty.name)).toHaveCount(0)
  const undo = page.getByRole('button', { name: 'Annuler' })
  await expect(undo).toBeFocused()
  expect((await stored(page)).followed).toEqual([thirty.id])

  await undo.click()
  await expect(card(page, treaty.name)).toBeFocused()
  expect((await stored(page)).followed).toEqual([treaty.id, thirty.id])
  await expect(page.getByRole('article')).toHaveCount(2)
})

test('shows the empty state once the last project is unfollowed', async ({ page }) => {
  await seed(page, [thirty.id])
  await page.goto('/musee')
  await card(page, thirty.name).getByRole('button', { name: 'Ne plus suivre' }).click()
  await expect(page.getByRole('button', { name: 'Annuler' })).toBeVisible()
  expect((await stored(page)).followed).toEqual([])
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Suis un projet depuis un wrap' })).toBeVisible()
})
