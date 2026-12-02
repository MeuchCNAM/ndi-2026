// The home page loads and the theme switch works with the keyboard.
import { expect, test } from '@playwright/test'

test('switches theme from the keyboard', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  const html = page.locator('html')
  await expect(html).not.toHaveClass(/dark/)
  await page.getByRole('button', { name: 'Changer de thème' }).focus()
  await page.keyboard.press('Enter')
  await expect(html).toHaveClass(/dark/)
})
