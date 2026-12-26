import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { verifySessionCookie, getSessionFromRequest, SESSION_COOKIE } from '@/lib/session'
import { kvGet, kvSet, kvSmembers, kvSadd } from '@/lib/db'
import type { CaseStudy } from '@/lib/types'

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
  const slugs = await kvSmembers('cs:index')
  const items = await Promise.all(slugs.map(s => kvGet<CaseStudy>(`cs:${s}`)))
  const list = items.filter(Boolean) as CaseStudy[]
  list.sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
  return NextResponse.json(list)
}

export async function POST(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  let body: Partial<CaseStudy>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  if (!body.slug || !body.title) return NextResponse.json({ error: 'slug and title required' }, { status: 422 })
  const now = new Date().toISOString()
  const item: CaseStudy = {
    slug: body.slug,
    title: body.title,
    industry: body.industry ?? '',
    service: body.service ?? '',
    challenge: body.challenge ?? '',
    approach: body.approach ?? [],
    results: body.results ?? [],
    metrics: body.metrics ?? [],
    stack: body.stack ?? [],
    order: body.order ?? 99,
    published: body.published ?? false,
    featured: body.featured ?? false,
    coverImage: body.coverImage,
    story: body.story,
    relatedCaseStudy: body.relatedCaseStudy,
    relatedPost: body.relatedPost,
    updatedAt: now,
  }
  await kvSet(`cs:${item.slug}`, item)
  await kvSadd('cs:index', item.slug)
  revalidatePath('/', 'layout')
  return NextResponse.json(item, { status: 201 })
}
