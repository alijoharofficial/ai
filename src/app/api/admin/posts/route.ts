import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { verifySessionCookie, getSessionFromRequest, SESSION_COOKIE } from '@/lib/session'
import { kvGet, kvSet, kvSmembers, kvSadd } from '@/lib/db'
import type { Post } from '@/lib/types'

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
  const ids = await kvSmembers('posts:index')
  const items = await Promise.all(ids.map(id => kvGet<Post>(`posts:${id}`)))
  const list = (items.filter(Boolean) as Post[]).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  return NextResponse.json(list)
}

export async function POST(req: NextRequest) {
  if (!requireAuth(req)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  let body: Partial<Post>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  if (!body.title) return NextResponse.json({ error: 'title required' }, { status: 422 })
  const id = body.id ?? body.slug ?? `post-${Date.now()}`
  const now = new Date().toISOString()
  const item: Post = {
    id,
    slug: body.slug ?? id,
    title: body.title,
    type: body.type ?? 'article',
    date: body.date ?? now.slice(0, 10),
    summary: body.summary,
    content: body.content,
    target_keyword: body.target_keyword,
    category: body.category,
    tags: body.tags,
    featured: body.featured ?? false,
    status: body.status ?? 'draft',
    meta_title: body.meta_title,
    meta_description: body.meta_description,
    updatedAt: now,
  }
  await kvSet(`posts:${id}`, item)
  await kvSadd('posts:index', id)
  revalidatePath('/', 'layout')
  return NextResponse.json(item, { status: 201 })
}
