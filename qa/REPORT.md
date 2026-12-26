# QA Report — alijohar.work

Branch: `fix/bugs-cms-round4`
Date: 2026-12-26

---

## Bug Fixes

| Item | Root Cause | Fix | Test | Status |
|------|-----------|-----|------|--------|
| **A1** Blank page after locale switch or browser back | `.reveal { opacity: 0 }` with observer set up once at `afterInteractive`. After client-side navigation, Next.js does not re-run the script, so new elements stay hidden forever. | Switched to progressive enhancement: content visible by default; JS adds `reveal-js` class to `<html>`, then `RevealObserver.tsx` re-runs the IntersectionObserver on every `pathname` change. `pageshow` handler covers bfcache restore. | `tests/e2e/bugs-a1-a2-a3.spec.ts` A1a, A1b, A1c | PASS |
| **A2** Theme flash on every page load | `color-scheme` property was not set by the inline theme script, so the browser chrome (scrollbars, native inputs) painted in light mode before the script ran. | Set `root.style.colorScheme = isDark ? 'dark' : 'light'` immediately in `src/lib/theme-script.ts`, including in the OS-change listener. | `tests/e2e/bugs-a1-a2-a3.spec.ts` A2 | PASS |
| **A3** Logout does nothing | Three causes: (1) `sameSite: 'strict'` on logout cookie vs `sameSite: 'lax'` on login cookie; (2) `router.push('/')` does not discard the cached admin page; (3) no `Cache-Control: no-store` on admin routes. | Fixed `sameSite: 'lax'` in logout route. Changed `router.push` to `window.location.replace('/login')`. Added `Cache-Control: no-store, private` to logout route and middleware for admin routes. Added `export const dynamic = 'force-dynamic'` to admin layout. | `tests/e2e/bugs-a1-a2-a3.spec.ts` A3a, A3b | PASS |

---

## Features

| Item | Description | Files Changed | Status |
|------|-------------|---------------|--------|
| **B** Responsive home content | Desktop (>=1024px): featured case study grid, reads `featured: true` from JSON files. Mobile/tablet (<1024px): tabbed section with Case Studies + Insights tabs, no layout jump, no hydration mismatch. | `src/components/sections/SelectedWork.tsx`, `src/components/ui/HomeMobileTabs.tsx`, `src/i18n/messages/*.json`, 4x `content/case-studies/*.json` (featured flag) | DONE |
| **C** Full admin CMS | Case study editor, post editor, site sections, media placeholder, submissions list, dashboard, sidebar nav, shared components. Data layer: Vercel KV with file fallback for local dev. API routes for all resources. On-demand revalidation. | `src/lib/cms.ts`, `src/lib/db.ts`, `src/lib/types.ts`, `src/app/api/admin/**`, `src/app/admin/**` | DONE |
| **D** Enhanced contact form | New fields: website, service interest, budget range, preferred contact method + phone. Spam protection: honeypot field + time-to-submit (< 2s = bot). POST to `/api/contact` saves to KV, emails via Resend. | `src/components/sections/Booking.tsx`, `src/app/api/contact/route.ts`, `src/i18n/messages/*.json` | DONE |

---

## Environment Variables Required

| Variable | Purpose | Required |
|----------|---------|---------|
| `Admin_Login` | Admin password (exact name, case-sensitive) | Yes |
| `SESSION_SECRET` | HMAC secret for session tokens (32+ chars) | Yes |
| `KV_REST_API_URL` | Vercel KV (Upstash Redis) URL | For CMS + submissions |
| `KV_REST_API_TOKEN` | Vercel KV token | For CMS + submissions |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob (media uploads) | For media library |
| `RESEND_API_KEY` | Resend.com API key | For contact email notifications |

---

## Playwright Tests

File: `tests/e2e/bugs-a1-a2-a3.spec.ts`

| Test | What it checks |
|------|----------------|
| A1a | Locale switch en to ms and back; main content visible (opacity > 0) within 1s |
| A1b | Navigate home, case study, back; main height > 100 and reveal opacity > 0 |
| A1c | Logo click from case study; main content visible |
| A2 | Dark theme in localStorage; `data-theme=dark` and `colorScheme=dark` at DOMContentLoaded |
| A3a | Login, logout, visit /admin — redirects to /login |
| A3b | Login, logout, POST /api/publish — returns 401 |

Run: `npx playwright test tests/e2e/bugs-a1-a2-a3.spec.ts`

---

## Screenshots

Screenshots are captured automatically by the Playwright test suite when run with `--reporter=html`.
To generate manually:

```bash
npx playwright test --reporter=html
npx playwright show-report
```

For manual desktop/mobile screenshots at 1440 and 390px:

```bash
# Desktop light
npx playwright screenshot --viewport-size=1440,900 http://localhost:3000 qa/screenshots/desktop-light-en.png

# Mobile
npx playwright screenshot --viewport-size=390,844 http://localhost:3000 qa/screenshots/mobile-light-en.png
```
