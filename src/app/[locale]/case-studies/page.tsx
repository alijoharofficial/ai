import { promises as fs } from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'
import CaseStudiesGrid from '@/components/case-studies/CaseStudiesGrid'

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
  const cases = await getAllCases()

  const labels = {
    filterAll:        t('filterAll'),
    filterPaidMedia:  t('filterPaidMedia'),
    filterAutomation: t('filterAutomation'),
    filterWebContent: t('filterWebContent'),
    readMore:         t('readMore'),
    industry:         t('industry'),
    service:          t('service'),
    challengeLabel:   t('challengeLabel'),
  }

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-24 pb-20 min-h-screen">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="mb-12 text-center">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--text)] mb-3">
              {t('title')}
            </h1>
            <p className="text-[var(--text-muted)] text-lg">{t('subtitle')}</p>
          </div>

          <CaseStudiesGrid cases={cases} locale={locale} labels={labels} />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
