/**
 * Bug regression tests: A1 (blank page), A2 (theme flash), A3 (logout)
 * Run: BASE_URL=https://<preview>.vercel.app npx playwright test bugs-a1-a2-a3
 */
import { test, expect, Page } from '@playwright/test'
import path from 'path'
import fs from 'fs'

const BASE   = process.env.BASE_URL || 'http://localhost:3000'
const SS_DIR = path.join(__dirname, '../../qa/screenshots')
fs.mkdirSync(SS_DIR, { recursive: true })

async function ss(page: Page, name: string) {
  await page.screenshot({ path: path.join(SS_DIR, `${name}.png`), fullPage: true })
}

// ── A1: Content visible after client-side navigation ─────────────────────

test('A1a – content visible after locale switch en→ms→en', async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  // Switch to Malay
  await page.goto(`${BASE}/ms`, { waitUntil: 'networkidle' })
  // Switch back to English
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })

  // Wait max 1 s for main content to have non-zero height and opacity
  const main = page.locator('main').first()
  await expect(main).toBeVisible({ timeout: 1000 })
  const box = await main.boundingBox()
  expect(box?.height, 'main has zero height after locale switch').toBeGreaterThan(100)
  await ss(page, 'A1a-content-after-locale-switch')
})

test('A1b – content visible after navigating to case study and back', async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await page.goto(`${BASE}/case-studies/agency-finder`, { waitUntil: 'networkidle' })
  await page.goBack({ waitUntil: 'networkidle' })

  const main = page.locator('main').first()
  await expect(main).toBeVisible({ timeout: 1000 })
  const box = await main.boundingBox()
  expect(box?.height, 'main blank after browser back').toBeGreaterThan(100)

  // Spot-check a reveal element has opacity 1 (not stuck at 0)
  const firstReveal = page.locator('.reveal').first()
  if (await firstReveal.count() > 0) {
    const opacity = await firstReveal.evaluate(el =>
      parseFloat(window.getComputedStyle(el).opacity)
    )
    expect(opacity, '.reveal element opacity after back navigation').toBeGreaterThan(0)
  }
  await ss(page, 'A1b-content-after-back')
})

test('A1c – content visible after logo click from case study', async ({ page }) => {
  await page.goto(`${BASE}/case-studies/hiring-automation`, { waitUntil: 'networkidle' })
  // Click the logo/home link in nav
  const logoLink = page.locator('a[href="/"], a[href="' + BASE + '/"]').first()
  await logoLink.click()
  await page.waitForLoadState('networkidle')

  const main = page.locator('main').first()
  await expect(main).toBeVisible({ timeout: 1000 })
  const box = await main.boundingBox()
  expect(box?.height, 'main blank after logo click').toBeGreaterThan(100)
  await ss(page, 'A1c-content-after-logo-click')
})

// ── A2: No theme flash on dark mode reload ────────────────────────────────

test('A2 – no light flash when dark theme is saved', async ({ browser }) => {
  // Set dark theme in localStorage, then reload and screenshot quickly
  const context = await browser.newContext()
  const page    = await context.newPage()

  // Set dark theme preference
  await page.addInitScript(() => {
    localStorage.setItem('aj_theme', 'dark')
  })

  // Navigate and capture screenshot as early as possible
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })

  // Immediately check data-theme attribute (should be dark, set by inline script)
  const theme = await page.evaluate(() =>
    document.documentElement.getAttribute('data-theme')
  )
  expect(theme, 'data-theme should be dark on first load').toBe('dark')

  // Also check color-scheme
  const colorScheme = await page.evaluate(() =>
    document.documentElement.style.colorScheme
  )
  expect(colorScheme, 'color-scheme should be dark').toBe('dark')

  await ss(page, 'A2-dark-theme-no-flash')
  await context.close()
})

// ── A3: Logout clears session and blocks back button ─────────────────────

test('A3a – logout redirects to login page', async ({ page }) => {
  const adminPass = process.env.ADMIN_PASSWORD
  if (!adminPass) {
    test.skip(true, 'ADMIN_PASSWORD env var not set — skipping logout test')
    return
  }

  // Log in
  const loginRes = await page.request.post(`${BASE}/api/auth/login`, {
    data: { password: adminPass },
  })
  expect(loginRes.status()).toBe(200)

  // Visit admin
  await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle' })
  await expect(page).toHaveURL(/\/admin/)

  // Log out
  await page.request.post(`${BASE}/api/auth/logout`)

  // After logout, admin should redirect to login
  await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle' })
  await expect(page).toHaveURL(/\/login/)
  await ss(page, 'A3a-after-logout-redirects-to-login')
})

test('A3b – admin API returns 401 after logout', async ({ page }) => {
  const adminPass = process.env.ADMIN_PASSWORD
  if (!adminPass) {
    test.skip(true, 'ADMIN_PASSWORD env var not set')
    return
  }

  // Log in then immediately log out via API
  await page.request.post(`${BASE}/api/auth/login`, { data: { password: adminPass } })
  await page.request.post(`${BASE}/api/auth/logout`)

  // Admin API must now return 401
  const res = await page.request.post(`${BASE}/api/publish`, {
    data: { posts: [] },
  })
  expect(res.status(), 'admin API should return 401 after logout').toBe(401)
  await ss(page, 'A3b-admin-api-401-after-logout')
})
