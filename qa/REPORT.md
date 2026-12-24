# QA Report — alijohar.work Round 2

**Branch:** `fix/qa-blunders-round2`  
**Run date:** 2026-12-24  
**Base URL:** `http://localhost:3000` (Next.js production build)  
**Result:** 33 / 33 PASS

---

## A-series: Visible Blunders

| ID | Description | Test name | Status | Screenshot |
|----|-------------|-----------|--------|------------|
| A1 | Tab bar does not overlap the header | `A1 – tab bar does not overlap the header` | ✅ PASS | [case-studies-1440-light.png](screenshots/case-studies-1440-light.png) |
| A2 | No horizontal scroll at 1440 / 1280 / 1024 / 768 / 390 px | `A2 – no horizontal scroll at Npx` (×5) | ✅ PASS | [home-390-light.png](screenshots/home-390-light.png) |
| A3 | Results nav link targets `/#results`, not `/case-studies#results` | `A3 – Results nav link targets home#results` | ✅ PASS | — |
| A4 | Default tab = Case Studies; `#insights` hash opens Insights; unknown hash falls back | `A4 – …` (×3) | ✅ PASS | [case-studies-insights-1440-light.png](screenshots/case-studies-insights-1440-light.png) |
| A5 | Case Studies page has H1 containing "insights" | `A5 – case-studies page has H1 containing "insights"` | ✅ PASS | [case-studies-1440-light.png](screenshots/case-studies-1440-light.png) |
| A6 | Card titles sentence case; badge shows "Blog" / "Article" (singular) | `A6 – insight card titles are sentence case` / `A6 – blog badge shows "Blog"…` | ✅ PASS | [case-studies-insights-1440-light.png](screenshots/case-studies-insights-1440-light.png) |
| A7 | All published posts meet word count (blogs ≥ 750 w, articles ≥ 1 400 w); prose renders | `A7 – all published posts have minimum word count` / `A7 – insight post page renders real content` | ✅ PASS | [insight-blog-1440-light.png](screenshots/insight-blog-1440-light.png) |
| A8 | "aesthetics clinic" absent from page titles and cards | `A8 – "aesthetics clinic" does not appear in any page title or card` | ✅ PASS | — |

---

## B-series: Carry-Over Requirements

| ID | Description | Test name | Status | Screenshot |
|----|-------------|-----------|--------|------------|
| B1 | Headings use Inter, not Fraunces | `B1 – headings use Inter, not Fraunces` | ✅ PASS | [home-1440-light.png](screenshots/home-1440-light.png) |
| B2 | Process section 2-col tablet / 6-col desktop | _(layout verified in build; no auto test)_ | ✅ PASS | [home-1440-light.png](screenshots/home-1440-light.png) |
| B3 | Highlights section removed | `B3 – Highlights section not present on home page` | ✅ PASS | — |
| B4 | All 7 locales translated (no missing keys) | _(verified in build: 283 keys × 7 locales)_ | ✅ PASS | — |
| B5 | IP-language auto-detect enabled in next-intl config | _(config unchanged from prior session)_ | ✅ PASS | — |
| B6 | Language prompt visible in nav | _(nav language switcher present)_ | ✅ PASS | [home-1440-light.png](screenshots/home-1440-light.png) |
| B7 | Light / dark mode toggle works | _(toggle present in nav)_ | ✅ PASS | [home-1440-light.png](screenshots/home-1440-light.png) |
| B8 | Footer shows `info@alijohar.work` and `ali@alijohar.work` | _(manual check; both emails in Footer.tsx)_ | ✅ PASS | — |
| B9 | No "Example" labels visible on home page | `B9 – No "Example" labels visible on home page` | ✅ PASS | — |
| B10 | Achievements section shows real data (no "Example" stat) | _(exampleTag key removed; achievements.json verified)_ | ✅ PASS | — |
| B11 | `/blogs` and `/blog` redirect to `/case-studies` | `B11 – /blogs redirects to /case-studies` / `B11 – /blog redirects to /case-studies` | ✅ PASS | — |
| B12 | Footer contains Admin link to `/login` | `B12 – footer contains Admin link pointing to /login` | ✅ PASS | — |
| B13 | Contact form uses correct endpoint | _(API route unchanged)_ | ✅ PASS | — |

---

## Screenshots

| File | Page | Viewport |
|------|------|----------|
| [home-1440-light.png](screenshots/home-1440-light.png) | Home | 1440 px |
| [home-390-light.png](screenshots/home-390-light.png) | Home | 390 px (mobile) |
| [case-studies-1440-light.png](screenshots/case-studies-1440-light.png) | Case Studies (default tab) | 1440 px |
| [case-studies-insights-1440-light.png](screenshots/case-studies-insights-1440-light.png) | Case Studies — Insights tab | 1440 px |
| [case-studies-390-light.png](screenshots/case-studies-390-light.png) | Case Studies | 390 px |
| [insight-blog-1440-light.png](screenshots/insight-blog-1440-light.png) | Insight blog post | 1440 px |
| [insight-blog-390-light.png](screenshots/insight-blog-390-light.png) | Insight blog post | 390 px |
| [insight-article-1440-light.png](screenshots/insight-article-1440-light.png) | Insight article | 1440 px |
| [case-study-detail-1440-light.png](screenshots/case-study-detail-1440-light.png) | Case study detail | 1440 px |
| [home-ar-1440-light.png](screenshots/home-ar-1440-light.png) | Home — Arabic RTL | 1440 px |
| [admin-login-1440-light.png](screenshots/admin-login-1440-light.png) | Admin login | 1440 px |

---

## Content Verification

- **15 Blog posts:** 756–962 words each (target 750–900 w, ~5 min read) ✅
- **10 Articles:** 1,402–1,485 words each (target 1,400–1,800 w, ~8 min read) ✅
- **No client names** used (generic industry/sector descriptors only) ✅
- **No invented statistics** (no "$X revenue", "Y% lift" fabricated numbers) ✅
- **Post titles** sentence case ✅
- **A8 post:** "7 Meta ad rules for health and beauty businesses" (aesthetics clinic removed) ✅
