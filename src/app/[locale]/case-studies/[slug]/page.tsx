import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'

const VALID_SLUGS = ['agency-finder', 'hiring-automation', 'social-automation', 'video-processing']

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

type CaseData = {
  title: string
  problem: string
  solution: string
  workflow: string[]
  stack: string[]
  metrics: Array<{ value: string; label: string; verified: boolean }>
}

export async function generateStaticParams() {
  const locales = ['en', 'zh', 'es', 'ar', 'fr', 'ms', 'ta']
  return locales.flatMap(locale =>
    VALID_SLUGS.map(slug => ({ locale, slug }))
  )
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params
  if (!VALID_SLUGS.includes(slug)) notFound()

  const t = await getTranslations('caseStudies')
  const c = t.raw(`cases.${slug}`) as CaseData
  const isRtl = locale === 'ar'
  const homeHref = locale === 'en' ? '/#case-studies' : `/${locale}/#case-studies`
  const bookingHref = locale === 'en' ? '/#booking' : `/${locale}/#booking`

  return (
    <>
      <Navbar locale={locale} />
      <main className="max-w-[800px] mx-auto px-5 sm:px-8 py-24" dir={isRtl ? 'rtl' : 'ltr'}>
        <a
          href={homeHref}
          className="text-sm text-[var(--text-muted)] hover:text-[var(--accent)] mb-8 inline-block"
        >
          ← {t('tag')}
        </a>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)] mb-8">{c.title}</h1>

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
            {t('problemLabel')}
          </h2>
          <p className="text-[var(--text-muted)] leading-relaxed">{c.problem}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
            {t('solutionLabel')}
          </h2>
          <p className="text-[var(--text-muted)] leading-relaxed">{c.solution}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
            {t('workflowLabel')}
          </h2>
          <div className="flex flex-col gap-3">
            {c.workflow.map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-sm flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </div>
                <div className="text-sm text-[var(--text)]">{step}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-4">
            {t('resultsLabel')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {c.metrics.map((m, i) => (
              <div key={i} className="relative bg-[var(--surface-2)] border border-[var(--border)] rounded-xl p-4 text-center">
                {!m.verified && (
                  <span className="absolute top-2 end-2 text-[9px] font-medium text-[var(--text-muted)] border border-[var(--border)] rounded-full px-1.5 py-0.5">
                    {t('exampleTag')}
                  </span>
                )}
                <div className="text-2xl font-bold font-serif text-[var(--accent)]">{m.value}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
            {t('stackLabel')}
          </h2>
          <div className="flex flex-wrap gap-2">
            {c.stack.map(tool => (
              <span key={tool} className="bg-[var(--accent-soft)] text-[var(--accent)] text-sm font-medium rounded-full px-3 py-1">
                {tool}
              </span>
            ))}
          </div>
        </section>

        <div className="border-t border-[var(--border)] pt-8 text-center">
          <a
            href={bookingHref}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold transition-colors"
          >
            {t('ctaPage')}
          </a>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
