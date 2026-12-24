import { MetadataRoute } from 'next'
import { promises as fs } from 'fs'
import path from 'path'

const BASE = 'https://alijohar.work'
const LOCALES = ['en', 'ms', 'zh', 'ta', 'ar', 'es', 'fr'] as const
const CASE_STUDY_SLUGS = [
  'beauty-clinic-appointments',
  'fitness-product-meta-google',
  'multi-service-clinic',
  'restaurant-paid-social',
  'fashion-brand-paid-media',
  'clinic-service-launch',
  'author-video-system',
  'agency-finder',
  'hiring-automation',
  'online-education-platform',
]

function localeUrl(locale: string, path = '') {
  const prefix = locale === 'en' ? '' : `/${locale}`
  return `${BASE}${prefix}${path}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = []

  // Load published post slugs
  let insightSlugs: string[] = []
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
    const posts = JSON.parse(raw) as Array<{ slug: string; status: string }>
    insightSlugs = posts.filter(p => p.status === 'published' && p.slug).map(p => p.slug)
  } catch { /* no posts */ }

  // Home pages
  for (const locale of LOCALES) {
    entries.push({
      url: localeUrl(locale),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: locale === 'en' ? 1.0 : 0.9,
    })
  }

  // Case studies listing + detail pages
  for (const locale of LOCALES) {
    entries.push({
      url: localeUrl(locale, '/case-studies'),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
    for (const slug of CASE_STUDY_SLUGS) {
      entries.push({
        url: localeUrl(locale, `/case-studies/${slug}`),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }

  // Insight posts (blogs + articles)
  for (const locale of LOCALES) {
    for (const slug of insightSlugs) {
      entries.push({
        url: localeUrl(locale, `/insights/${slug}`),
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 0.6,
      })
    }
  }

  return entries
}
