import { promises as fs } from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'
import CaseStudiesPageTabs from '@/components/case-studies/CaseStudiesPageTabs'

export interface CaseStudy {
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
  featured: boolean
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
}

async function getAllCases(): Promise<CaseStudy[]> {
  const dir = path.join(process.cwd(), 'content', 'case-studies')
  const files = await fs.readdir(dir)
  const all = await Promise.all(
    files.filter(f => f.endsWith('.json')).map(async f => {
      const raw = await fs.readFile(path.join(dir, f), 'utf-8')
      return JSON.parse(raw) as CaseStudy
    })
  )
  return all.filter(c => c.published).sort((a, b) => a.order - b.order)
}

async function getAllPosts(): Promise<Post[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
    const all: Post[] = JSON.parse(raw)
    return all.filter(p => p.status === 'published')
  } catch {
    return []
  }
}

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'caseStudiesPage' })
  return {
    title: t('metaTitle'),
    description: t('metaDesc'),
  }
}

export default async function CaseStudiesPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'caseStudiesPage' })
  const tBlogs = await getTranslations({ locale, namespace: 'blogs' })

  const [cases, posts] = await Promise.all([getAllCases(), getAllPosts()])

  const caseLabels = {
    filterAll:        t('filterAll'),
    filterPaidMedia:  t('filterPaidMedia'),
    filterAutomation: t('filterAutomation'),
    filterWebContent: t('filterWebContent'),
    readMore:         t('readMore'),
    industry:         t('industry'),
    service:          t('service'),
    challengeLabel:   t('challengeLabel'),
  }

  const insightLabels = {
    catAll:       tBlogs('catAll'),
    catBlog:      tBlogs('catBlog'),
    catArticle:   tBlogs('catArticle'),
    badgeBlog:    tBlogs('badgeBlog'),
    badgeArticle: tBlogs('badgeArticle'),
    readMore:     tBlogs('readMore'),
    empty:        tBlogs('empty.title'),
  }

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-24 pb-20 min-h-screen">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="mb-12 text-center">
            <h1 className="mb-3">{t('h1')}</h1>
            <p className="text-[var(--text-muted)] text-lg">{t('subtitle')}</p>
          </div>

          <CaseStudiesPageTabs
            cases={cases}
            posts={posts}
            locale={locale}
            caseLabels={caseLabels}
            insightLabels={insightLabels}
            tabCaseStudies={t('tabCaseStudies')}
            tabInsights={t('tabInsights')}
          />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
