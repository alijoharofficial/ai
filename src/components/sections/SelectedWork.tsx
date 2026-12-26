import { promises as fs } from 'fs'
import path from 'path'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import HomeMobileTabs from '@/components/ui/HomeMobileTabs'

interface CaseStudy {
  slug: string
  title: string
  industry: string
  service: string
  challenge: string
  metrics: Array<{ value: string; label: string }>
  featured: boolean
  published: boolean
  order: number
}

interface Post {
  id: string
  title: string
  slug: string
  type?: string
  date?: string
  summary?: string
  read_time?: number
  tags?: string[]
  status?: string
  featured?: boolean
}

async function getFeaturedStudies(): Promise<CaseStudy[]> {
  const dir = path.join(process.cwd(), 'content', 'case-studies')
  const files = await fs.readdir(dir)
  const all: CaseStudy[] = (
    await Promise.all(
      files.filter(f => f.endsWith('.json')).map(async f => {
        const raw = await fs.readFile(path.join(dir, f), 'utf-8')
        return JSON.parse(raw) as CaseStudy
      })
    )
  ).filter(c => c.published && c.featured).sort((a, b) => a.order - b.order)
  return all.slice(0, 6)
}

async function getRecentPosts(): Promise<Post[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
    const all = JSON.parse(raw) as Post[]
    return all.filter(p => p.status === 'published').slice(0, 4)
  } catch {
    return []
  }
}

const SERVICE_COLORS: Record<string, string> = {
  'paid-media':  'bg-[var(--accent-soft)] text-[var(--accent)]',
  'automation':  'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'web-content': 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
}

export default async function SelectedWork({ locale }: { locale: string }) {
  const t       = await getTranslations('selectedWork')
  const studies = await getFeaturedStudies()
  const posts   = await getRecentPosts()
  const prefix  = locale === 'en' ? '' : `/${locale}`

  const caseCards = studies.map(study => {
    const href     = `${prefix}/case-studies/${study.slug}`
    const badgeCls = SERVICE_COLORS[study.service] ?? SERVICE_COLORS['paid-media']
    return (
      <Link
        key={study.slug}
        href={href}
        className="group flex flex-col p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-200"
      >
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--border)]/60 text-[var(--text-muted)]">
            {study.industry}
          </span>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badgeCls}`}>
            {study.service.replace(/-/g, ' ')}
          </span>
        </div>
        <h3 className="font-serif font-bold text-[var(--text)] mb-3 leading-snug group-hover:text-[var(--accent)] transition-colors flex-1">
          {study.title}
        </h3>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4 line-clamp-3">
          {study.challenge}
        </p>
        {study.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-3 mb-4">
            {study.metrics.slice(0, 2).map((m, i) => (
              <div key={i} className="bg-[var(--accent-soft)] rounded-xl p-3 text-center">
                <div className="font-serif font-bold text-[var(--accent)] text-lg leading-none">{m.value}</div>
                <div className="text-[10px] text-[var(--text-muted)] mt-1 leading-tight">{m.label}</div>
              </div>
            ))}
          </div>
        )}
        <span className="mt-auto text-sm font-medium text-[var(--accent)] group-hover:underline">
          {t('readCase')} →
        </span>
      </Link>
    )
  })

  return (
    <section id="selected-work" className="py-20 px-5 sm:px-8 bg-[var(--surface)]">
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
          {/* "View all" only shown on desktop alongside desktop grid */}
          <Link
            href={`${prefix}/case-studies`}
            className="hidden lg:inline text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            {t('viewAll')} →
          </Link>
        </div>

        {/* Desktop (≥1024px): featured case study cards */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {caseCards}
        </div>

        {/* Mobile/tablet (<1024px): tabbed compact section */}
        <div className="lg:hidden">
          <HomeMobileTabs
            caseStudies={studies.map(s => ({
              slug: s.slug,
              title: s.title,
              industry: s.industry,
              service: s.service,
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
          />
        </div>
      </div>
    </section>
  )
}
