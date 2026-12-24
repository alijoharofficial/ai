import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { verifySessionCookie } from './lib/session'

const intlMiddleware = createMiddleware(routing)
const ADMIN_PATHS = ['/admin', '/admin/new', '/admin/edit']

type Locale = 'en' | 'ms' | 'zh' | 'ta' | 'ar' | 'es' | 'fr'

const COUNTRY_MAP: Record<string, Locale> = {
  // Malay
  MY: 'ms', BN: 'ms',
  // Chinese
  CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',
  // Arabic
  SA: 'ar', AE: 'ar', QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar',
  JO: 'ar', LB: 'ar', SY: 'ar', IQ: 'ar', YE: 'ar', LY: 'ar',
  TN: 'ar', DZ: 'ar', MA: 'ar', EG: 'ar',
  // Spanish
  ES: 'es', MX: 'es', CO: 'es', AR: 'es', PE: 'es', VE: 'es',
  CL: 'es', EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es',
  HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  // French
  FR: 'fr', BE: 'fr', CH: 'fr', LU: 'fr', MC: 'fr', CI: 'fr',
  SN: 'fr', ML: 'fr', NE: 'fr', BF: 'fr', GN: 'fr', TG: 'fr',
  BJ: 'fr', CM: 'fr', CF: 'fr', TD: 'fr', CG: 'fr', CD: 'fr',
  GA: 'fr', MG: 'fr', MR: 'fr',
}

const ACCEPT_LANG_MAP: Record<string, Locale> = {
  ms: 'ms', zh: 'zh', ta: 'ta', ar: 'ar', es: 'es', fr: 'fr',
}

function isBot(ua: string): boolean {
  return /bot|crawler|spider|crawling|googlebot|bingbot|slurp|duckduck|facebot|ia_archiver/i.test(ua)
}

function localeFromAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null
  const langs = header.split(',').map(l => l.split(';')[0].trim().toLowerCase().split('-')[0])
  for (const lang of langs) {
    if (ACCEPT_LANG_MAP[lang]) return ACCEPT_LANG_MAP[lang]
  }
  return null
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Admin guard
  if (ADMIN_PATHS.some(p => pathname === p || pathname.startsWith(p + '/'))) {
    const sessionSecret = process.env.SESSION_SECRET
    if (!sessionSecret) return NextResponse.redirect(new URL('/login', req.url))
    const cookie = req.cookies.get('aj_session')?.value
    const valid = cookie ? verifySessionCookie(cookie, sessionSecret) : false
    if (!valid) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  // Only apply IP detection to root "/" (en default path)
  // Already-prefixed paths (/ms, /zh, etc.) are handled by intlMiddleware
  const isRootEn = pathname === '/'

  if (isRootEn) {
    const ua = req.headers.get('user-agent') ?? ''
    // Never redirect bots
    if (isBot(ua)) return intlMiddleware(req)

    // 1. Cookie takes precedence (user already chose)
    const cookieLang = req.cookies.get('NEXT_LOCALE')?.value as Locale | undefined
    if (cookieLang && routing.locales.includes(cookieLang as Locale) && cookieLang !== 'en') {
      const res = NextResponse.redirect(new URL(`/${cookieLang}`, req.url))
      res.headers.set('Cache-Control', 'private, no-store')
      res.headers.set('Vary', 'Cookie, x-vercel-ip-country')
      return res
    }

    // 2. IP country
    const country = (req.headers.get('x-vercel-ip-country') ?? '').toUpperCase()
    const ipLocale = COUNTRY_MAP[country]
    if (ipLocale && ipLocale !== 'en') {
      const res = NextResponse.redirect(new URL(`/${ipLocale}`, req.url))
      res.headers.set('Cache-Control', 'private, no-store')
      res.headers.set('Vary', 'Cookie, x-vercel-ip-country')
      return res
    }

    // 3. Accept-Language fallback
    const acceptLang = req.headers.get('accept-language')
    const browserLocale = localeFromAcceptLanguage(acceptLang)
    if (browserLocale && browserLocale !== 'en') {
      const res = NextResponse.redirect(new URL(`/${browserLocale}`, req.url))
      res.headers.set('Cache-Control', 'private, no-store')
      res.headers.set('Vary', 'Cookie, x-vercel-ip-country')
      return res
    }
  }

  return intlMiddleware(req)
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
}
