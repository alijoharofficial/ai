import { test, expect } from '@playwright/test'

const BASE = 'http://localhost:3002'

test.describe('Carousel — 1440px desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('all project cards in one row (same top position)', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() =>
      document.querySelector('#selected-work')?.scrollIntoView({ behavior: 'instant' })
    )
    await page.waitForTimeout(400)

    const cards = page.locator('#selected-work .carousel-track a')
    const count = await cards.count()
    expect(count).toBeGreaterThan(0)

    // All visible cards should share approximately the same top position
    const tops: number[] = []
    for (let i = 0; i < Math.min(count, 3); i++) {
      const box = await cards.nth(i).boundingBox()
      if (box) tops.push(Math.round(box.y))
    }
    const diff = Math.max(...tops) - Math.min(...tops)
    expect(diff).toBeLessThan(5)
  })

  test('next arrow moves the carousel', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() =>
      document.querySelector('#selected-work')?.scrollIntoView({ behavior: 'instant' })
    )
    await page.waitForTimeout(400)

    const track = page.locator('#selected-work .hidden.lg\\:block .carousel-track')
    const scrollBefore = await track.evaluate((el: HTMLElement) => el.scrollLeft)

    const nextBtn = page.locator('#selected-work .hidden.lg\\:block button[aria-label*="Next"]')
    if (await nextBtn.isVisible()) {
      await nextBtn.click()
      await page.waitForTimeout(500)
      const scrollAfter = await track.evaluate((el: HTMLElement) => el.scrollLeft)
      expect(scrollAfter).toBeGreaterThan(scrollBefore)
    }
  })
})

test.describe('Carousel — 390px mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('no horizontal page scroll', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
    const viewWidth = await page.evaluate(() => window.innerWidth)
    expect(bodyWidth).toBeLessThanOrEqual(viewWidth + 2)
  })
})

test.describe('Footer columns — desktop 1440px', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('Popular Blogs hidden, Popular Case Studies visible', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() =>
      document.querySelector('footer')?.scrollIntoView({ behavior: 'instant' })
    )
    await page.waitForTimeout(300)

    // Case studies heading should be visible
    const casesHeading = page.locator('footer h3', { hasText: /Popular Case Studies/i })
    await expect(casesHeading).toBeVisible()

    // Popular Blogs heading should be hidden via lg:hidden
    const blogsHeading = page.locator('footer h3', { hasText: /Popular Blogs/i })
    await expect(blogsHeading).toBeHidden()
  })
})

test.describe('Footer columns — 390px mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('both Popular Case Studies and Popular Blogs visible', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() =>
      document.querySelector('footer')?.scrollIntoView({ behavior: 'instant' })
    )
    await page.waitForTimeout(300)

    const casesHeading = page.locator('footer h3', { hasText: /Popular Case Studies/i })
    await expect(casesHeading).toBeVisible()

    const blogsHeading = page.locator('footer h3', { hasText: /Popular Blogs/i })
    await expect(blogsHeading).toBeVisible()
  })
})

test.describe('Footer columns — 768px tablet', () => {
  test.use({ viewport: { width: 768, height: 1024 } })

  test('both Popular Case Studies and Popular Blogs visible', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() =>
      document.querySelector('footer')?.scrollIntoView({ behavior: 'instant' })
    )
    await page.waitForTimeout(300)

    const casesHeading = page.locator('footer h3', { hasText: /Popular Case Studies/i })
    await expect(casesHeading).toBeVisible()

    const blogsHeading = page.locator('footer h3', { hasText: /Popular Blogs/i })
    await expect(blogsHeading).toBeVisible()
  })
})

test.describe('Section backgrounds — light mode', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('About, Booking and footer have three distinct backgrounds', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })

    const aboutBg = await page.evaluate(() => {
      const el = document.querySelector('#about') as HTMLElement
      return el ? getComputedStyle(el).backgroundColor : ''
    })
    const bookingBg = await page.evaluate(() => {
      const el = document.querySelector('#booking') as HTMLElement
      return el ? getComputedStyle(el).backgroundColor : ''
    })
    const footerBg = await page.evaluate(() => {
      const el = document.querySelector('footer') as HTMLElement
      return el ? getComputedStyle(el).backgroundColor : ''
    })

    expect(aboutBg).toBeTruthy()
    expect(bookingBg).toBeTruthy()
    expect(footerBg).toBeTruthy()
    // All three must be different
    expect(aboutBg).not.toBe(bookingBg)
    expect(bookingBg).not.toBe(footerBg)
    expect(aboutBg).not.toBe(footerBg)
  })
})

test.describe('Section backgrounds — dark mode', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('About, Booking and footer have three distinct backgrounds in dark mode', async ({ page }) => {
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark')
    })
    await page.waitForTimeout(300)

    const aboutBg = await page.evaluate(() => {
      const el = document.querySelector('#about') as HTMLElement
      return el ? getComputedStyle(el).backgroundColor : ''
    })
    const bookingBg = await page.evaluate(() => {
      const el = document.querySelector('#booking') as HTMLElement
      return el ? getComputedStyle(el).backgroundColor : ''
    })
    const footerBg = await page.evaluate(() => {
      const el = document.querySelector('footer') as HTMLElement
      return el ? getComputedStyle(el).backgroundColor : ''
    })

    expect(aboutBg).not.toBe(bookingBg)
    expect(bookingBg).not.toBe(footerBg)
    expect(aboutBg).not.toBe(footerBg)
  })
})
