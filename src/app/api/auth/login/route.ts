import { NextRequest, NextResponse } from 'next/server'
import { createHash, timingSafeEqual } from 'crypto'
import { makeSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/session'

// In-memory brute-force protection (resets on cold start)
const attempts = new Map<string, { count: number; resetAt: number }>()
const MAX_ATTEMPTS  = 5
const WINDOW_MS     = 15 * 60 * 1000
const LOCKOUT_DELAY = 2000

function getIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

function sha256(s: string) {
  return createHash('sha256').update(s, 'utf8').digest()
}

export async function POST(req: NextRequest) {
  const ip  = getIp(req)
  const now = Date.now()
  const rec = attempts.get(ip)

  if (rec && now <= rec.resetAt && rec.count >= MAX_ATTEMPTS) {
    await new Promise(r => setTimeout(r, LOCKOUT_DELAY))
    return NextResponse.json({ error: 'Too many attempts. Try again later.' }, { status: 429 })
  }

  const adminPass     = process.env.Admin_Login
  const sessionSecret = process.env.SESSION_SECRET

  if (!adminPass || !sessionSecret) {
    const missing = !adminPass ? 'Admin_Login' : 'SESSION_SECRET'
    console.error(`[login] Missing env var: ${missing}`)
    return NextResponse.json({ error: 'server_misconfiguration' }, { status: 500 })
  }

  let password: string
  try {
    const body = await req.json()
    password   = body?.password
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  password = password.trim()
  if (password.length === 0) {
    return NextResponse.json({ error: 'password required' }, { status: 400 })
  }

  const inputHash  = sha256(password)
  const storedHash = sha256(adminPass.trim())
  const match = inputHash.length === storedHash.length &&
    timingSafeEqual(inputHash, storedHash)

  if (!match) {
    if (!rec || now > rec.resetAt) {
      attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    } else {
      rec.count++
    }
    await new Promise(r => setTimeout(r, LOCKOUT_DELAY))
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 })
  }

  attempts.delete(ip)

  const token = makeSessionToken(sessionSecret)
  const res   = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure:   true,
    sameSite: 'lax',
    path:     '/',
    maxAge:   SESSION_MAX_AGE,
  })
  return res
}
