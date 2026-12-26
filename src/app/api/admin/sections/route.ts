import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { verifySessionCookie, getSessionFromRequest, SESSION_COOKIE } from '@/lib/session'
import { kvGet, kvSet, kvSmembers, kvSadd } from '@/lib/db'
import type { SiteSection } from '@/lib/types'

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
  const keys = await kvSmembers('sections:index')
  const items = await Promise.all(keys.map(k => kvGet<SiteSection>(`sections:${k}`)))
  return NextResponse.json(items.filter(Boolean) as SiteSection[])
}

export async function POST(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  let body: Partial<SiteSection>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  if (!body.key) return NextResponse.json({ error: 'key required' }, { status: 422 })
  const item: SiteSection = {
    key: body.key,
    label: body.label ?? body.key,
    data: body.data ?? {},
    updatedAt: new Date().toISOString(),
  }
  await kvSet(`sections:${item.key}`, item)
  await kvSadd('sections:index', item.key)
  revalidatePath('/', 'layout')
  return NextResponse.json(item)
}
