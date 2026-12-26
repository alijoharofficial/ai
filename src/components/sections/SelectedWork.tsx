import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import HomeMobileTabs from '@/components/ui/HomeMobileTabs'
import CaseStudyCarousel from '@/components/ui/CaseStudyCarousel'
import { getFeaturedCaseStudies, getPublishedPosts } from '@/lib/cms'

export default async function SelectedWork({ locale }: { locale: string }) {
  const t       = await getTranslations('selectedWork')
  const studies = await getFeaturedCaseStudies(10)
  const posts   = (await getPublishedPosts()).slice(0, 4)
  const prefix  = locale === 'en' ? '' : `/${locale}`

  return (
    <section id="selected-work" className="py-20 px-5 sm:px-8 bg-[var(--surface)] overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3">
              {t('tag')}
            </span>
            <h2
              className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)]"
              dangerouslySetInnerHTML={{ __html: t.raw('h2') as string }}
            />
          </div>
          <Link
            href={`${prefix}/case-studies`}
            className="hidden lg:inline text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            {t('viewAll')} →
          </Link>
        </div>

        {/* Desktop (≥1024px): carousel */}
        <div className="hidden lg:block">
          <CaseStudyCarousel items={studies} locale={locale} readCaseLabel={t('readCase')} />
        </div>

        {/* Mobile/tablet (<1024px): tabbed compact section */}
        <div className="lg:hidden">
          <HomeMobileTabs
            caseStudies={studies.map(s => ({
              slug: s.slug,
              title: s.title,
              industry: s.industry,
              service: s.service,
              metrics: s.metrics,
              challenge: s.challenge,
              href: `${prefix}/case-studies/${s.slug}`,
            }))}
            posts={posts.map(p => ({
              slug: p.slug,
              title: p.title,
              summary: p.summary,
              date: p.date,
              href: `${prefix}/insights/${p.slug}`,
            }))}
            viewAllCases={`${prefix}/case-studies`}
            viewAllPosts={`${prefix}/case-studies#insights`}
            labelCases={t('tabCases')}
            labelInsights={t('tabInsights')}
            viewAllLabel={t('viewAll')}
            viewAllInsightsLabel={t('viewAllInsights')}
            readCaseLabel={t('readCase')}
            locale={locale}
          />
        </div>
      </div>
    </section>
  )
}
