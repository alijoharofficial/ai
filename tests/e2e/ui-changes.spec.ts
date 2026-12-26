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

// ─── Process "How it works" line fix ───────────────────────────────────────

/** Freeze all animations so getBoundingClientRect is stable for measurement. */
async function freezeAnimations(page: import('@playwright/test').Page) {
  await page.addStyleTag({
    content: '*, *::before, *::after { animation-duration: 0.001ms !important; animation-delay: 0s !important; transition-duration: 0.001ms !important; }',
  })
  await page.evaluate(() => {
    document.querySelectorAll('.reveal').forEach(e => e.classList.add('visible'))
    document.querySelector('#process')?.scrollIntoView({ behavior: 'instant' })
  })
  await page.waitForTimeout(100)
}

test.describe('Process timeline — mobile line fix', () => {
  for (const width of [390, 768]) {
    test(`${width}px: line does not go below last circle centre`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('http://localhost:3003', { waitUntil: 'networkidle' })
      await freezeAnimations(page)

      const result = await page.evaluate(() => {
        const section = document.querySelector('#process')
        if (!section) return { error: 'no section' }

        // All circles in the mobile timeline (lg:hidden wrapper)
        const mobile = section.querySelector('.lg\\:hidden')
        if (!mobile) return { error: 'no mobile container' }

        const circles = Array.from(mobile.querySelectorAll('.rounded-full'))
        if (circles.length === 0) return { error: 'no circles' }

        const lastCircle = circles[circles.length - 1] as HTMLElement
        const sectionRect = section.getBoundingClientRect()
        const lastRect = lastCircle.getBoundingClientRect()
        const lastCentreY = lastRect.top + lastRect.height / 2 - sectionRect.top

        // All connector line divs (w-0.5 absolute inside each step, not circles)
        const connectors = Array.from(
          mobile.querySelectorAll('div[aria-hidden]')
        ) as HTMLElement[]

        let maxLineBottom = 0
        for (const line of connectors) {
          const r = line.getBoundingClientRect()
          const bottom = r.bottom - sectionRect.top
          if (bottom > maxLineBottom) maxLineBottom = bottom
        }

        return { lastCentreY, maxLineBottom, connectorCount: connectors.length }
      })

      if ('error' in result) {
        throw new Error(`Setup error: ${result.error}`)
      }

      // The furthest line bottom should not exceed the last circle centre (+5px tolerance)
      expect(result.maxLineBottom).toBeLessThanOrEqual(result.lastCentreY + 5)
      // There should be connectors between the circles (n-1 connectors for n circles)
      expect(result.connectorCount).toBeGreaterThan(0)
    })

    test(`${width}px: no gaps in line between circles 01 and last`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('http://localhost:3003', { waitUntil: 'networkidle' })
      await freezeAnimations(page)

      const result = await page.evaluate(() => {
        const section = document.querySelector('#process')
        if (!section) return { error: 'no section' }
        const mobile = section.querySelector('.lg\\:hidden')
        if (!mobile) return { error: 'no mobile' }

        const circles = Array.from(mobile.querySelectorAll('.rounded-full')) as HTMLElement[]
        const connectors = Array.from(mobile.querySelectorAll('div[aria-hidden]')) as HTMLElement[]
        const sectionRect = section.getBoundingClientRect()

        // Each connector should start at or just below the circle above it
        // and end at or just above the circle below it
        const gaps: string[] = []
        for (let i = 0; i < circles.length - 1; i++) {
          const circleBottom = circles[i].getBoundingClientRect().bottom - sectionRect.top
          const nextCircleTop = circles[i + 1].getBoundingClientRect().top - sectionRect.top
          const connector = connectors[i]
          if (!connector) { gaps.push(`missing connector ${i}`); continue }
          const lineTop = connector.getBoundingClientRect().top - sectionRect.top
          const lineBottom = connector.getBoundingClientRect().bottom - sectionRect.top
          // Allow 2px tolerance
          if (lineTop > circleBottom + 2) gaps.push(`gap above step ${i + 1}`)
          if (lineBottom < nextCircleTop - 2) gaps.push(`gap below step ${i + 1}`)
        }
        return { gaps, circleCount: circles.length, connectorCount: connectors.length }
      })

      if ('error' in result) throw new Error(result.error)
      expect(result.gaps).toEqual([])
      expect(result.connectorCount).toBe(result.circleCount - 1)
    })
  }
})
