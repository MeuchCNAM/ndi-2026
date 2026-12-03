// The desktop backdrop (issue #47): decorative, so hidden from assistive
// tech, and it never makes the page scroll sideways. How it looks, and the
// `--backdrop` tint (app-frame.tsx), are checked by looking (testing rules).
import { expect, test } from '@playwright/test'

test('is hidden from assistive tech and adds no sideways scroll', async ({ page }) => {
  await page.goto('/themes')
  await expect(page.locator('[data-slot="backdrop"]')).toHaveAttribute('aria-hidden', 'true')
  const sideways = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(sideways).toBe(0)
})
