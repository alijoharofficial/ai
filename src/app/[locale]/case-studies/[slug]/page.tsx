import { promises as fs } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'
import { buildAlternates } from '@/lib/hreflang'

interface StorySection {
  heading: string
  body: string
}

interface CaseStudy {
  slug: string
  title: string
  industry: string
  service: string
  challenge: string
  approach: string[]
  results: string[]
  metrics: Array<{ value: string; label: string }>
  stack: string[]
  order: number
  published: boolean
  story?: StorySection[]
  relatedCaseStudy?: string
  relatedPost?: string
}

async function getCase(slug: string): Promise<CaseStudy | null> {
  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), 'content', 'case-studies', `${slug}.json`),
      'utf-8'
    )
    return JSON.parse(raw)
  } catch {
    return null
  }
}

async function getAllSlugs(): Promise<string[]> {
  const dir = path.join(process.cwd(), 'content', 'case-studies')
  const files = await fs.readdir(dir)
  return files.filter(f => f.endsWith('.json')).map(f => f.replace('.json', ''))
}

async function getNextCase(currentSlug: string): Promise<CaseStudy | null> {
  const dir = path.join(process.cwd(), 'content', 'case-studies')
  const files = await fs.readdir(dir)
  const all: CaseStudy[] = (
    await Promise.all(
      files.filter(f => f.endsWith('.json')).map(async f => {
        const raw = await fs.readFile(path.join(dir, f), 'utf-8')
        return JSON.parse(raw) as CaseStudy
      })
    )
  )
    .filter(c => c.published)
    .sort((a, b) => a.order - b.order)
  const idx = all.findIndex(c => c.slug === currentSlug)
  return all[(idx + 1) % all.length] ?? null
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const locales = ['en', 'ms', 'zh', 'ta', 'ar', 'es', 'fr']
  const slugs = await getAllSlugs()
  return locales.flatMap(locale => slugs.map(slug => ({ locale, slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const c = await getCase(slug)
  if (!c) return {}
  return {
    title: `${c.title} | Ali Johar`,
    description: c.challenge,
    ...buildAlternates(`/case-studies/${slug}`),
  }
}

const SERVICE_COLORS: Record<string, string> = {
  'paid-media':  'bg-[var(--accent-soft)] text-[var(--accent)]',
  'automation':  'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'web-content': 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { locale, slug } = await params
  const c = await getCase(slug)
  if (!c || !c.published) notFound()

  const t = await getTranslations({ locale, namespace: 'caseStudiesPage' })
  const nextCase = await getNextCase(slug)

  // Use translated fields when available (added by task-5 i18n agent)
  let displayTitle    = c.title
  let displayChallenge = c.challenge
  let displayApproach = c.approach
  let displayResults  = c.results
  let displayMetricsLabels: string[] | null = null
  if (locale !== 'en') {
    try {
      const tCs = await getTranslations({ locale, namespace: `caseStudies.${slug}` })
      displayTitle     = tCs('title')
      displayChallenge = tCs('challenge')
      displayApproach  = tCs.raw('approach') as string[]
      displayResults   = tCs.raw('results') as string[]
      displayMetricsLabels = tCs.raw('metricsLabels') as string[]
    } catch {
      // Fall back to English if translations not yet added
    }
  }

  const isRtl = locale === 'ar'
  const csHref = locale === 'en' ? '/case-studies' : `/${locale}/case-studies`
  const bookingHref = locale === 'en' ? '/#booking' : `/${locale}/#booking`
  const badgeCls = SERVICE_COLORS[c.service] ?? SERVICE_COLORS['paid-media']

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-24 pb-20 min-h-screen" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="max-w-[800px] mx-auto px-5 sm:px-8">

          <a
            href={csHref}
            className="inline-flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] mb-8 transition-colors"
          >
            {t('back')}
          </a>

          <div className="mb-10">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--border)]/60 text-[var(--text-muted)]">
                {c.industry}
              </span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badgeCls}`}>
                {c.service.replace(/-/g, ' ')}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)] leading-tight">
              {displayTitle}
            </h1>
          </div>

          {c.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-4 mb-10">
              {c.metrics.map((m, i) => (
                <div key={i} className="bg-[var(--surface-2)] border border-[var(--border)] rounded-2xl p-5 text-center">
                  <div className="font-serif text-3xl font-bold text-[var(--accent)] mb-1">{m.value}</div>
                  <div className="text-xs text-[var(--text-muted)] leading-snug">
                    {displayMetricsLabels?.[i] ?? m.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <section className="mb-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
              {t('challengeLabel')}
            </h2>
            <p className="text-[var(--text-muted)] leading-relaxed">{displayChallenge}</p>
          </section>

          <section className="mb-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-5">
              {t('approachLabel')}
            </h2>
            <div className="flex flex-col gap-3">
              {displayApproach.map((step, i) => (
                <div key={i} className={`flex items-start gap-4 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="w-7 h-7 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm text-[var(--text)] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
              {t('resultsLabel')}
            </h2>
            <ul className="space-y-2.5">
              {displayResults.map((r, i) => (
                <li key={i} className={`flex items-start gap-3 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                  <span className="text-[var(--accent)] mt-0.5 flex-shrink-0">&#10003;</span>
                  <span className="text-sm text-[var(--text-muted)] leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
              {t('stackLabel')}
            </h2>
            <div className={`flex flex-wrap gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
              {c.stack.map(tool => (
                <span key={tool} className="bg-[var(--accent-soft)] text-[var(--accent)] text-sm font-medium rounded-full px-3 py-1">
                  {tool}
                </span>
              ))}
            </div>
          </section>

          {/* Full story section */}
          {c.story && c.story.length > 0 && (
            <section className="mb-12">
              <h2 className="font-serif text-2xl font-bold text-[var(--text)] mb-8">
                {t('storyHeading')}
              </h2>
              <div className="space-y-8 max-w-prose">
                {c.story.map((section, i) => (
                  <div key={i}>
                    <h3 className="font-semibold text-[var(--text)] mb-2">{section.heading}</h3>
                    <p className="text-[var(--text-muted)] leading-relaxed text-sm sm:text-base">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="border-t border-[var(--border)] pt-10 text-center space-y-3">
            <h3 className="font-serif text-2xl font-bold text-[var(--text)]">{t('ctaHeading')}</h3>
            <p className="text-[var(--text-muted)] text-sm">{t('ctaBody')}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={bookingHref}
                className="px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold transition-colors"
              >
                {t('ctaButton')}
              </a>
              <a href="mailto:info@alijohar.work" className="text-sm text-[var(--accent)] hover:underline">
                {t('ctaEmail')} info@alijohar.work
              </a>
            </div>
          </div>

          {nextCase && (
            <div className="mt-14 pt-8 border-t border-[var(--border)]">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] block mb-3">
                {t('nextCase')}
              </span>
              <a
                href={locale === 'en' ? `/case-studies/${nextCase.slug}` : `/${locale}/case-studies/${nextCase.slug}`}
                className="group flex items-center justify-between p-5 rounded-2xl border border-[var(--border)] hover:border-[var(--accent)]/40 transition-colors"
              >
                <span className="font-serif font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {nextCase.title}
                </span>
                <span className="text-[var(--accent)] text-lg">&#8594;</span>
              </a>
            </div>
          )}

        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
