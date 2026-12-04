// First launch and changing one's themes (feature 1, issue #9): the chips are
// toggle buttons, the main button waits for a choice, and the choice is
// stored and survives a reload. The redirect from home belongs to home's spec.
import { expect, test, type Page } from '@playwright/test'

const STORAGE_KEY = 'ndi:v1'

const storedThemes = (page: Page) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}').themes ?? [], STORAGE_KEY)

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
})

test('first launch (step 2): choose themes, then « Voir mon wrap du jour » saves them and goes home', async ({
  page,
}) => {
  await page.goto('/bienvenue/themes')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  // The chips are named by the question, step 2's h1 (#82).
  const group = page.getByRole('group')
  await expect(group).toHaveAccessibleName(/.+/)
  await expect(group.getByRole('button')).toHaveCount(8)
  const start = page.getByRole('button', { name: 'Voir mon wrap du jour' })
  await expect(start).toBeDisabled()

  const oceans = group.getByRole('button', { name: 'Océans' })
  await expect(oceans).toHaveAttribute('aria-pressed', 'false')
  await oceans.click()
  await expect(oceans).toHaveAttribute('aria-pressed', 'true')
  await group.getByRole('button', { name: 'Espace' }).click()
  await expect(start).toBeEnabled()

  await start.click()
  await expect(page).toHaveURL('/')
  expect(await storedThemes(page)).toEqual(['oceans', 'espace'])
})

test('unchoosing the last theme disables the button again', async ({ page }) => {
  await page.goto('/bienvenue/themes')
  const climat = page.getByRole('button', { name: 'Climat' })
  const start = page.getByRole('button', { name: 'Voir mon wrap du jour' })
  await climat.click()
  await expect(start).toBeEnabled()
  await climat.click()
  await expect(climat).toHaveAttribute('aria-pressed', 'false')
  await expect(start).toBeDisabled()
})

test('works with the keyboard alone', async ({ page }) => {
  await page.goto('/bienvenue/themes')
  const sante = page.getByRole('button', { name: 'Santé' })
  await sante.focus()
  await page.keyboard.press('Space')
  await expect(sante).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Voir mon wrap du jour' }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/')
  expect(await storedThemes(page)).toEqual(['sante'])
})

test.describe('/themes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/bienvenue')
    await page.evaluate(
      (key) => localStorage.setItem(key, JSON.stringify({ themes: ['nature'] })),
      STORAGE_KEY,
    )
    await page.goto('/themes')
  })

  test('shows the stored themes and saves a change', async ({ page }) => {
    const nature = page.getByRole('button', { name: 'Nature' })
    await expect(nature).toHaveAttribute('aria-pressed', 'true')
    await page.getByRole('button', { name: 'Villes' }).click()
    await page.getByRole('button', { name: 'Enregistrer' }).click()
    await expect(page).toHaveURL('/')
    expect(await storedThemes(page)).toEqual(['nature', 'villes'])
  })

  test('« Retour » leaves without saving', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Nature' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await page.getByRole('button', { name: 'Villes' }).click()
    await page.getByRole('link', { name: 'Retour' }).click()
    await expect(page).toHaveURL('/')
    expect(await storedThemes(page)).toEqual(['nature'])
  })
})
