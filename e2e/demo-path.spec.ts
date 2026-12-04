// The 60-second path (#21), as one flow: first launch → themes → home → wrap
// of the day → « En savoir plus » → follow a project → recap → Mon musée.
// Each screen's own behaviour is in its own spec; this checks they connect.
import { expect, test } from '@playwright/test'

import { getWrap } from '../content'

const wrap = getWrap('oceans')!
const count = wrap.slides.length
const moreAt = wrap.slides.findIndex((slide) => slide.kind === 'figure' && slide.detail)
const projectAt = wrap.slides.findIndex((slide) => slide.kind === 'project')
const shown = wrap.slides[projectAt]
const project = wrap.projects.find((p) => shown.kind === 'project' && p.id === shown.projectId)!

test('goes from a first launch to a followed project in Mon musée', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page).toHaveURL(/\/bienvenue$/)
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: 'Océans' }).click()
  await page.getByRole('button', { name: 'Voir mon wrap du jour' }).click()

  await expect(page).toHaveURL(/\/(wrap\/oceans)?$/)
  if (new URL(page.url()).pathname === '/') {
    await page.getByRole('link', { name: /Lancer le wrap/ }).click()
  }
  await expect(page).toHaveURL(/\/wrap\/oceans$/)
  await page.waitForLoadState('networkidle')

  const position = page.getByText(/^Page \d+ sur \d+$/)
  let at = 0
  const goTo = async (target: number) => {
    for (; at < target; at++) await page.keyboard.press('ArrowRight')
    await expect(position).toHaveText(`Page ${target + 1} sur ${count}`)
  }

  await goTo(moreAt)
  await page.getByRole('button', { name: 'En savoir plus' }).click()
  const panel = page.getByRole('dialog', { name: 'En savoir plus' })
  await expect(panel).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()

  await goTo(projectAt)
  await page.getByRole('button', { name: 'Suivre ce projet' }).click()
  await expect(page.getByRole('button', { name: 'Suivre ce projet' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  await goTo(count - 1)
  await page.goto('/musee')
  await expect(page.getByRole('article', { name: project.name })).toBeVisible()
})
