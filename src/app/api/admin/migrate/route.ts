import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'
import { requireAdmin } from '@/lib/admin-auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const authErr = await requireAdmin(req)
  if (authErr) return authErr

  if (!process.env.KV_REST_API_URL) {
    return NextResponse.json({ error: 'KV_REST_API_URL not set' }, { status: 500 })
  }

  const { kv } = await import('@vercel/kv')
  const log: string[] = []

  // Case studies
  try {
    const dir = path.join(process.cwd(), 'content', 'case-studies')
    const files = (await fs.readdir(dir)).filter(f => f.endsWith('.json'))
    for (const f of files) {
      const cs = JSON.parse(await fs.readFile(path.join(dir, f), 'utf-8'))
      await kv.set(`cs:${cs.slug}`, cs)
      await kv.sadd('cs:index', cs.slug)
      log.push(`cs:${cs.slug}`)
    }
  } catch (err) {
    return NextResponse.json({ error: `Case studies failed: ${err}`, log }, { status: 500 })
  }

  // Posts
  try {
    const postsRaw = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
    const posts = JSON.parse(postsRaw) as Array<Record<string, unknown>>
    for (const p of posts) {
      const id = (p.id ?? p.slug) as string
      await kv.set(`post:${id}`, p)
      await kv.sadd('post:index', id)
      log.push(`post:${id}`)
    }
  } catch (err) {
    return NextResponse.json({ error: `Posts failed: ${err}`, log }, { status: 500 })
  }

  return NextResponse.json({ ok: true, migrated: log.length, log })
}
