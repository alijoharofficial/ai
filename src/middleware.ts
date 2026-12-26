import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

const intlMiddleware = createMiddleware(routing)
const ADMIN_PATHS = ['/admin', '/admin/new', '/admin/edit']

type Locale = 'en' | 'ms' | 'zh' | 'ta' | 'ar' | 'es' | 'fr'

const COUNTRY_MAP: Record<string, Locale> = {
  // Malay
  MY: 'ms', BN: 'ms',
  // Chinese
  CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',
  // Tamil
  LK: 'ta',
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

function b64urlDecode(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/')
  const pad  = (4 - (b64.length % 4)) % 4
  const raw  = atob(b64 + '='.repeat(pad))
  return Uint8Array.from(raw, c => c.charCodeAt(0))
}

function b64urlEncode(buf: Uint8Array): string {
  return btoa(String.fromCharCode(...buf))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

/** Edge-compatible HMAC-SHA256 session verify (Web Crypto). */
async function verifySessionEdge(token: string, secret: string): Promise<boolean> {
  if (!token || typeof token !== 'string') return false
  const parts = token.split('.')
  if (parts.length !== 3) return false
  const [header, payload, sig] = parts

  try {
    const enc  = new TextEncoder()
    const key  = await crypto.subtle.importKey(
      'raw', enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false, ['sign'],
    )
    const sigBuf     = await crypto.subtle.sign('HMAC', key, enc.encode(`${header}.${payload}`))
    const expectedSig = b64urlEncode(new Uint8Array(sigBuf))

    if (sig.length !== expectedSig.length) return false
    // Constant-time compare
    let diff = 0
    for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expectedSig.charCodeAt(i)
    if (diff !== 0) return false

    const decoded = JSON.parse(new TextDecoder().decode(b64urlDecode(payload)))
    if (!decoded.exp || Math.floor(Date.now() / 1000) > decoded.exp) return false
    if (decoded.sub !== 'admin') return false
    return true
  } catch {
    return false
  }
}

function isBot(ua: string): boolean {
  return /bot|crawler|spider|crawling|googlebot|bingbot|slurp|duckduck|facebot|ia_archiver/i.test(ua)
}

/** Read the country code from Cloudflare first, then Vercel. */
function getCountry(req: NextRequest): string {
  const cf = (req.headers.get('cf-ipcountry') ?? '').toUpperCase()
  if (cf && cf !== 'XX' && cf !== 'T1') return cf
  const vercel = (req.headers.get('x-vercel-ip-country') ?? '').toUpperCase()
  if (vercel && vercel !== 'XX' && vercel !== 'T1') return vercel
  return ''
}

/** Is this a public page that should get language detection? */
function shouldDetect(pathname: string): boolean {
  if (pathname.startsWith('/admin')) return false
  if (pathname.startsWith('/login')) return false
  if (pathname.startsWith('/api/')) return false
  if (pathname.match(/\.(ico|png|svg|jpg|jpeg|webp|avif|css|js|json|txt|xml|woff2?)$/)) return false
  // Already prefixed — intlMiddleware handles these
  if (pathname.match(/^\/(ms|zh|ta|ar|es|fr)(\/|$)/)) return false
  return true
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // ── Admin guard ──────────────────────────────────────────────────────────
  if (ADMIN_PATHS.some(p => pathname === p || pathname.startsWith(p + '/'))) {
    const sessionSecret = process.env.SESSION_SECRET
    if (!sessionSecret) return NextResponse.redirect(new URL('/login', req.url))
    const cookie = req.cookies.get('aj_session')?.value
    const valid  = cookie ? await verifySessionEdge(cookie, sessionSecret) : false
    if (!valid) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
    const adminRes = NextResponse.next()
    adminRes.headers.set('Cache-Control', 'no-store, private')
    return adminRes
  }

  // ── Language detection on un-prefixed public pages ───────────────────────
  if (shouldDetect(pathname)) {
    const ua = req.headers.get('user-agent') ?? ''
    if (!isBot(ua)) {
      // 1. Visitor's saved language choice takes absolute precedence (including English)
      const chosenLang = req.cookies.get('aj_lang_choice')?.value as Locale | undefined
      if (chosenLang && routing.locales.includes(chosenLang as Locale)) {
        if (chosenLang !== 'en') {
          const dest = new URL(`/${chosenLang}${pathname === '/' ? '' : pathname}${req.nextUrl.search}`, req.url)
          const res  = NextResponse.redirect(dest, { status: 307 })
          res.headers.set('Cache-Control', 'private, no-store')
          return res
        }
        // chosen English — fall through to intlMiddleware (serve English)
      } else {
        // 2. IP country
        const country  = getCountry(req)
        const ipLocale = COUNTRY_MAP[country]
        if (ipLocale) {
          const dest = new URL(`/${ipLocale}${pathname === '/' ? '' : pathname}${req.nextUrl.search}`, req.url)
          const res  = NextResponse.redirect(dest, { status: 307 })
          res.headers.set('Cache-Control', 'private, no-store')
          return res
        }
      }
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
