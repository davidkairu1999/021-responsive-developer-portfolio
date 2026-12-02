import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('filters combine, empty state resets, and details work with the keyboard', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Interfaces', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(1)
  await expect(page.getByRole('status')).toHaveText('1 project shown')
  await page.getByRole('searchbox').fill('No such project')
  await expect(page.getByRole('heading', { name: 'No projects found' })).toBeVisible()
  await page.getByRole('button', { name: 'Reset filters' }).click()
  await expect(page.locator('.project-card')).toHaveCount(3)
  const detail = page.locator('summary').first()
  await detail.focus(); await page.keyboard.press('Enter')
  await expect(page.locator('details').first()).toHaveAttribute('open', '')
  await expect(page.locator('details').first().getByText(/fictional team workspace/)).toBeVisible()
  await page.keyboard.press('Space')
  await expect(page.locator('details').first()).not.toHaveAttribute('open', '')
})

test('theme persists across reload and stays isolated', async ({ page }) => {
  await page.goto('./')
  await page.evaluate(() => localStorage.setItem('project100:022:theme:v1', 'retained'))
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  expect(await page.evaluate(() => localStorage.getItem('project100:022:theme:v1'))).toBe('retained')
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('invalid theme is preserved until the user chooses and blocked writes are reported', async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('project100:021:theme:v1', 'bad-value'); Storage.prototype.setItem = () => { throw new DOMException('Blocked', 'SecurityError') } })
  await page.goto('./')
  await expect(page.getByText(/Saved theme preference was not recognized/)).toBeVisible()
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.getByText(/Theme could not be saved/)).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  expect(await page.evaluate(() => localStorage.getItem('project100:021:theme:v1'))).toBe('bad-value')
})

test('skip link, desktop anchors, focus visibility, and reduced motion', async ({ page }) => {
  await page.goto('./')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  expect(await page.getByRole('link', { name: 'Skip to content' }).evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid')
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  for (const name of ['Work', 'About', 'Contact']) { await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name, exact: true }).click(); expect(new URL(page.url()).hash).toBe(`#${name.toLowerCase()}`) }
  expect(await page.locator('html').evaluate(el => getComputedStyle(el).scrollBehavior)).toBe('auto')
})

test('mobile menu closes on Escape, restores focus, and follows navigation', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 }); await page.goto('./')
  const menu = page.locator('.menu-button')
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).not.toBeVisible()
  await menu.click(); await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab'); await page.keyboard.press('Escape')
  await expect(menu).toBeFocused(); await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await menu.click(); await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work', exact: true }).click()
  await expect(menu).toHaveAttribute('aria-expanded', 'false'); await expect(page).toHaveURL(/#work$/)
})

for (const width of [375, 768, 1440]) {
  test(`responsive ${width}px: assets, console, accessibility, and actual screenshot`, async ({ page }) => {
    const errors: string[] = []; page.on('pageerror', error => errors.push(error.message)); page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) }); page.on('requestfailed', request => errors.push(request.url()))
    await page.setViewportSize({ width, height: 1000 })
    const response = await page.goto('./'); expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const base = new URL(page.url()).pathname
    const images = await page.locator('.project-card img').evaluateAll(nodes => nodes.map(node => { const image = node as HTMLImageElement; return { source: image.src, loaded: image.complete && image.naturalWidth > 0 } }))
    expect(images).toHaveLength(3); for (const image of images) { expect(image.loaded).toBe(true); expect(new URL(image.source).pathname).toContain(`${base}images/`) }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const lightResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze(); expect(lightResults.violations).toEqual([])
    await page.screenshot({ path: `docs/screenshots/portfolio-${width}.png`, fullPage: true })
    await page.getByRole('button', { name: 'Switch to dark theme' }).click()
    const darkResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze(); expect(darkResults.violations).toEqual([])
    if (width === 1440) await page.screenshot({ path: 'docs/screenshots/portfolio-dark.png', fullPage: true })
    expect(errors).toEqual([])
  })
}
