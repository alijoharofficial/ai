import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { verifySessionCookie } from './lib/session'

const intlMiddleware = createMiddleware(routing)

// Paths that require admin authentication
const ADMIN_PATHS = ['/admin', '/admin/new', '/admin/edit']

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

  // Run next-intl middleware for all other routes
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
