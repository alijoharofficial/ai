import { NextRequest, NextResponse } from 'next/server'
import { verifySessionCookie, getSessionFromRequest, SESSION_COOKIE } from '@/lib/session'
import { kvGet, kvSet, kvSmembers } from '@/lib/db'
import type { ContactSubmission } from '@/lib/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function requireAuth(req: NextRequest): boolean {
  const secret = process.env.SESSION_SECRET
  if (!secret) return false
  const token = req.cookies.get(SESSION_COOKIE)?.value ?? getSessionFromRequest(req as unknown as Request)
  return !!(token && verifySessionCookie(token, secret))
}

export async function GET(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  const ids = await kvSmembers('submissions:index')
  const items = await Promise.all(ids.map(id => kvGet<ContactSubmission>(`submissions:${id}`)))
  const list = (items.filter(Boolean) as ContactSubmission[]).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  return NextResponse.json(list)
}

export async function PATCH(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  let body: { id: string; read: boolean }
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  if (!body.id) return NextResponse.json({ error: 'id required' }, { status: 422 })
  const item = await kvGet<ContactSubmission>(`submissions:${body.id}`)
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  item.read = body.read ?? true
  await kvSet(`submissions:${body.id}`, item)
  return NextResponse.json(item)
}
