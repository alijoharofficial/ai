import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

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

async function verifySession(token: string, secret: string): Promise<boolean> {
  if (!token || typeof token !== 'string') return false
  const parts = token.split('.')
  if (parts.length !== 3) return false
  const [header, payload, sig] = parts
  try {
    const enc = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw', enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
    )
    const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(`${header}.${payload}`))
    const expected = b64urlEncode(new Uint8Array(sigBuf))
    if (sig.length !== expected.length) return false
    let diff = 0
    for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i)
    if (diff !== 0) return false
    const decoded = JSON.parse(new TextDecoder().decode(b64urlDecode(payload)))
    if (!decoded.exp || Math.floor(Date.now() / 1000) > decoded.exp) return false
    if (decoded.sub !== 'admin') return false
    return true
  } catch {
    return false
  }
}

/** Returns null if authenticated, or a 401 NextResponse. */
export async function requireAdmin(req?: NextRequest): Promise<NextResponse | null> {
  const secret = process.env.SESSION_SECRET
  if (!secret) return NextResponse.json({ error: 'Misconfigured' }, { status: 500 })

  let token: string | undefined
  if (req) {
    token = req.cookies.get('aj_session')?.value
  } else {
    const jar = await cookies()
    token = jar.get('aj_session')?.value
  }

  const valid = token ? await verifySession(token, secret) : false
  if (!valid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return null
}
