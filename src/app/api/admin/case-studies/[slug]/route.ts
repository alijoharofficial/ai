import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { verifySessionCookie, getSessionFromRequest, SESSION_COOKIE } from '@/lib/session'
import { kvGet, kvSet, kvDel, kvSrem } from '@/lib/db'
import type { CaseStudy } from '@/lib/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function requireAuth(req: NextRequest): boolean {
  const secret = process.env.SESSION_SECRET
  if (!secret) return false
  const token = req.cookies.get(SESSION_COOKIE)?.value ?? getSessionFromRequest(req as unknown as Request)
  return !!(token && verifySessionCookie(token, secret))
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  const { slug } = await params
  const item = await kvGet<CaseStudy>(`cs:${slug}`)
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(item)
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  const { slug } = await params
  let body: Partial<CaseStudy>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  const existing = await kvGet<CaseStudy>(`cs:${slug}`)
  const updated: CaseStudy = { ...(existing ?? {} as CaseStudy), ...body, slug, updatedAt: new Date().toISOString() }
  await kvSet(`cs:${slug}`, updated)
  revalidatePath('/', 'layout')
  return NextResponse.json(updated)
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  const { slug } = await params
  await kvDel(`cs:${slug}`)
  await kvSrem('cs:index', slug)
  revalidatePath('/', 'layout')
  return NextResponse.json({ ok: true })
}
