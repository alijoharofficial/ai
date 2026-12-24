import { createHmac, timingSafeEqual } from 'crypto'

function b64url(buf: Buffer): string {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

export function makeSessionToken(secret: string): string {
  const header  = b64url(Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'AJT' })))
  const exp     = Math.floor(Date.now() / 1000) + 7 * 24 * 3600 // 7 days
  const payload = b64url(Buffer.from(JSON.stringify({ sub: 'admin', exp })))
  const signing = `${header}.${payload}`
  const sig     = b64url(createHmac('sha256', secret).update(signing).digest())
  return `${signing}.${sig}`
}

export function verifySessionCookie(token: string, secret: string): boolean {
  if (!token || typeof token !== 'string') return false
  const parts = token.split('.')
  if (parts.length !== 3) return false

  const [header, payload, sig] = parts
  const signing     = `${header}.${payload}`
  const expectedSig = b64url(createHmac('sha256', secret).update(signing).digest())

  if (sig.length !== expectedSig.length) return false
  try {
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) return false
  } catch {
    return false
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64').toString('utf8'))
    if (!decoded.exp || Math.floor(Date.now() / 1000) > decoded.exp) return false
    if (decoded.sub !== 'admin') return false
  } catch {
    return false
  }

  return true
}

export function getSessionFromRequest(req: Request): string | null {
  const cookie = req.headers.get('cookie') || ''
  const match  = cookie.match(/(?:^|;\s*)aj_session=([^;]+)/)
  return match ? match[1] : null
}

export const SESSION_COOKIE = 'aj_session'
export const SESSION_MAX_AGE = 7 * 24 * 3600 // seconds
