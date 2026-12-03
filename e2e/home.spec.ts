// Home (#10, the bento of #38): first visit goes to onboarding, a returning
// visitor gets the wrap of the day, the streak, Mon musée and every wrap. The wrap and onboarding pages
// are other issues: here we check where home sends people, not those pages.
import { expect, test, type Page } from '@playwright/test'

type Seed = { followed?: string[]; seenMilestones?: string[] }

/** Seeds the saved state (D-009) before any script runs, with visits counted back from today. */
async function seed(
  page: Page,
  themes: string[],
  daysBeforeToday: number[] = [],
  { followed = [], seenMilestones = [] }: Seed = {},
) {
  await page.addInitScript(
    ({ themes, daysBeforeToday, followed, seenMilestones }) => {
      // Only on the first load of the test: a reload must keep what the app wrote.
      if (sessionStorage.getItem('seeded')) return
      sessionStorage.setItem('seeded', '1')
      const pad = (n: number) => String(n).padStart(2, '0')
      const visits = daysBeforeToday.map((n) => {
        const d = new Date()
        d.setDate(d.getDate() - n)
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
      })
      localStorage.setItem('ndi:v1', JSON.stringify({ themes, followed, visits, seenMilestones }))
    },
    { themes, daysBeforeToday, followed, seenMilestones },
  )
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
})

test('sends a first-time visitor to onboarding', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/bienvenue$/)
})

test('keeps a returning visitor on home', async ({ page }) => {
  await seed(page, ['oceans'])
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Le wrap du jour' })).toBeVisible()
  await expect(page.getByTestId('streak')).toBeVisible()
  expect(new URL(page.url()).pathname).toBe('/')
})

test('launches the wrap of the day from a preferred theme', async ({ page }) => {
  await seed(page, ['oceans'])
  await page.goto('/')
  const launch = page.getByRole('link', { name: /Lancer le wrap/ })
  await expect(launch).toHaveAttribute('href', '/wrap/oceans')
  await launch.click()
  await expect(page).toHaveURL(/\/wrap\/oceans$/)
})

test('falls back to a written wrap when the preferred themes have none yet', async ({ page }) => {
  // Climat is a stub until its wrap is written: any written wrap will do.
  await seed(page, ['climat'])
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Lancer le wrap/ })).toHaveAttribute(
    'href',
    /^\/wrap\//,
  )
})

test('lists the other themes and links the theme chooser', async ({ page }) => {
  await seed(page, ['oceans'])
  await page.goto('/')
  const all = page.getByRole('region', { name: 'Tous les wraps' })
  // Océans is today's wrap: it leads the bento, the list holds the others.
  await expect(all.getByRole('listitem')).toHaveCount(7)
  await expect(all.getByText('Énergie')).toBeVisible()
  await expect(all.getByRole('link', { name: 'Mes thèmes' })).toHaveAttribute('href', '/themes')
})

test('shows followed projects and their new steps in Mon musée', async ({ page }) => {
  // The treaty's passed steps (2023, 2026) aren't marked as seen yet.
  await seed(page, ['oceans'], [], { followed: ['traite-haute-mer'] })
  await page.goto('/')
  const musee = page.getByRole('main').getByRole('link', { name: /^Mon musée/ })
  await expect(musee).toHaveAttribute('href', '/musee')
  await expect(musee).toContainText('1')
  await expect(musee).toContainText(/nouvelles? étapes?/)
})

test('shows no new step once every passed step is seen', async ({ page }) => {
  await seed(page, ['oceans'], [], {
    followed: ['traite-haute-mer'],
    seenMilestones: [
      'traite-haute-mer/traite-haute-mer-adoption',
      'traite-haute-mer/traite-haute-mer-vigueur',
    ],
  })
  await page.goto('/')
  const musee = page.getByRole('main').getByRole('link', { name: /^Mon musée/ })
  await expect(musee).toContainText('1')
  await expect(musee).not.toContainText(/étape/)
})

test('counts the streak of consecutive days, today included', async ({ page }) => {
  await seed(page, ['oceans'], [1, 2])
  await page.goto('/')
  await expect(page.getByTestId('streak')).toContainText('3')

  // The visit was recorded: it is still counted after a reload.
  await page.reload()
  await expect(page.getByTestId('streak')).toContainText('3')
})

test('reaches every link from the keyboard, with a visible focus', async ({ page }) => {
  await seed(page, ['oceans'])
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Lancer le wrap/ })).toBeVisible()

  const links = await page.getByRole('main').getByRole('link').all()
  expect(links.length).toBeGreaterThan(0)
  for (const link of links) {
    await page.keyboard.press('Tab')
    await expect(link).toBeFocused()
    const outline = await link.evaluate((el) => getComputedStyle(el).outlineStyle)
    expect(outline).not.toBe('none')
  }
})

test('reflows without horizontal scrolling', async ({ page }) => {
  await seed(page, ['oceans'])
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Lancer le wrap/ })).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
})
