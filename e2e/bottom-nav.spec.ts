// The bottom navigation (issue #12): on every screen but the full-screen
// ones, the current page marked for screen readers, links that lead where
// they say. How it looks is checked by looking, not here.
import { expect, test, type Page } from '@playwright/test'

const nav = (page: Page) => page.getByRole('navigation', { name: 'Navigation principale' })

test('marks the current page and only that one', async ({ page }) => {
  await page.goto('/')
  await expect(nav(page).getByRole('link', { name: 'Accueil' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  await expect(nav(page).locator('[aria-current]')).toHaveCount(1)
})

// Target sizes (44px) are checked by looking, like all layout (testing rules).
test('links to Mon musée and Mes thèmes', async ({ page }) => {
  await page.goto('/')
  for (const [name, path] of [
    ['Mon musée', '/musee'],
    ['Mes thèmes', '/themes'],
  ]) {
    const link = nav(page).getByRole('link', { name })
    await expect(link).toHaveAttribute('href', path)
  }
})

test('stays in view while the page scrolls', async ({ page }) => {
  await page.goto('/')
  await page.mouse.wheel(0, 2000)
  await expect(nav(page)).toBeInViewport()
})

test('comes after the page content in the keyboard order', async ({ page }) => {
  await page.goto('/')
  await nav(page).getByRole('link', { name: 'Accueil' }).focus()
  await page.keyboard.press('Tab')
  await expect(nav(page).getByRole('link', { name: 'Mon musée' })).toBeFocused()
})

for (const path of ['/bienvenue', '/bienvenue/themes', '/wrap/oceans']) {
  test(`is absent on the full-screen ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('body')).toBeVisible()
    await expect(nav(page)).toHaveCount(0)
  })
}
