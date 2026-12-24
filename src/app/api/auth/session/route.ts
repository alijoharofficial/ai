import { NextRequest, NextResponse } from 'next/server'
import { verifySessionCookie, SESSION_COOKIE } from '@/lib/session'

export async function GET(req: NextRequest) {
  const secret = process.env.SESSION_SECRET
  if (!secret) return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })

  const token = req.cookies.get(SESSION_COOKIE)?.value
  if (!token || !verifySessionCookie(token, secret)) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }
  return NextResponse.json({ ok: true })
}
