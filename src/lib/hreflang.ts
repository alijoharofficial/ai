const BASE = 'https://alijohar.work'
const LOCALES = ['en', 'ms', 'zh', 'ta', 'ar', 'es', 'fr'] as const

function localePath(locale: string, path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`
  return locale === 'en' ? `${BASE}${p}` : `${BASE}/${locale}${p}`
}

export function buildAlternates(path: string) {
  const languages: Record<string, string> = { 'x-default': localePath('en', path) }
  for (const locale of LOCALES) {
    languages[locale] = localePath(locale, path)
  }
  return { alternates: { languages, canonical: localePath('en', path) } }
}
