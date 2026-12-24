import { MetadataRoute } from 'next'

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

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  // Home pages
  for (const locale of LOCALES) {
    entries.push({
      url: localeUrl(locale),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: locale === 'en' ? 1.0 : 0.9,
    })
  }

  // Blogs listing
  for (const locale of LOCALES) {
    entries.push({
      url: localeUrl(locale, '/blogs'),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    })
  }

  // Case studies listing + detail pages
  for (const locale of LOCALES) {
    entries.push({
      url: localeUrl(locale, '/case-studies'),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    })
    for (const slug of CASE_STUDY_SLUGS) {
      entries.push({
        url: localeUrl(locale, `/case-studies/${slug}`),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    }
  }

  return entries
}
