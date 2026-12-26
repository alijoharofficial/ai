import { NextResponse } from 'next/server'
import { SESSION_COOKIE } from '@/lib/session'

export async function POST() {
  const res = NextResponse.json({ ok: true })
  // Must match the cookie attributes used at login (lax, not strict)
  // so the browser actually clears the right cookie.
  res.cookies.set(SESSION_COOKIE, '', {
    httpOnly: true,
    secure:   true,
    sameSite: 'lax',
    path:     '/',
    maxAge:   0,
  })
  res.headers.set('Cache-Control', 'no-store, private')
  return res
}
