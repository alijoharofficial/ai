import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { verifySessionCookie } from './lib/session'
import { countryToLocale, isBot } from './lib/geo'

const intlMiddleware = createMiddleware(routing)
const ADMIN_PATHS = ['/admin', '/admin/new', '/admin/edit']
const LOCALES: string[] = [...routing.locales]

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Guard admin routes (locale-unaware — /admin is never prefixed)
  if (ADMIN_PATHS.some(p => pathname === p || pathname.startsWith(p + '/'))) {
    const sessionSecret = process.env.SESSION_SECRET
    if (!sessionSecret) {
      return NextResponse.redirect(new URL('/login', req.url))
    }
    const cookie = req.cookies.get('aj_session')?.value
    const valid = cookie ? verifySessionCookie(cookie, sessionSecret) : false
    if (!valid) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  // Skip API and static
  if (pathname.startsWith('/api/') || pathname.startsWith('/_next/')) {
    return NextResponse.next()
  }

  // Bot check — never redirect bots
  const ua = req.headers.get('user-agent')
  if (isBot(ua)) return intlMiddleware(req)

  // If URL already has a locale prefix, respect it
  const hasLocalePrefix = LOCALES.filter(l => l !== 'en').some(
    l => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  )
  if (hasLocalePrefix) return intlMiddleware(req)

  // Check for saved lang cookie (manual choice wins)
  const langCookie = req.cookies.get('lang')?.value
  if (langCookie && LOCALES.includes(langCookie)) {
    if (langCookie !== 'en' && pathname === '/') {
      const url = req.nextUrl.clone()
      url.pathname = `/${langCookie}`
      const res = NextResponse.redirect(url, 307)
      res.headers.set('Cache-Control', 'private, no-store')
      res.headers.set('Vary', 'x-vercel-ip-country, Cookie')
      return res
    }
    return intlMiddleware(req)
  }

  // IP-based redirect — only on the root path, first visit (no cookie)
  if (pathname === '/') {
    const country = req.headers.get('x-vercel-ip-country')
    const ipLocale = countryToLocale(country)
    if (ipLocale !== 'en') {
      const url = req.nextUrl.clone()
      url.pathname = `/${ipLocale}`
      const res = NextResponse.redirect(url, 307)
      res.headers.set('Cache-Control', 'private, no-store')
      res.headers.set('Vary', 'x-vercel-ip-country, Cookie')
      return res
    }
  }

  return intlMiddleware(req)
}

export const config = {
  matcher: [
    // Admin routes
    '/admin/:path*',
    // next-intl: match all except static files and api
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
}
