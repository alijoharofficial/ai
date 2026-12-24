import { NextRequest, NextResponse } from 'next/server'
import { verifySessionCookie, getSessionFromRequest, SESSION_COOKIE } from '@/lib/session'

interface Post {
  id: string
  title: string
  [key: string]: unknown
}

export async function POST(req: NextRequest) {
  // Auth
  const secret = process.env.SESSION_SECRET
  if (!secret) return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })

  const token = req.cookies.get(SESSION_COOKIE)?.value ?? getSessionFromRequest(req as unknown as Request)
  if (!token || !verifySessionCookie(token, secret)) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const GITHUB_TOKEN = process.env.GITHUB_TOKEN
  if (!GITHUB_TOKEN) return NextResponse.json({ error: 'GITHUB_TOKEN not configured' }, { status: 500 })

  // Validate body
  let posts: Post[]
  try {
    const body = await req.json()
    posts = body?.posts
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!Array.isArray(posts) || posts.length > 1000) {
    return NextResponse.json({ error: 'posts must be an array of ≤1000 items' }, { status: 400 })
  }
  for (const p of posts) {
    if (typeof p !== 'object' || p === null || typeof p.id !== 'string' || typeof p.title !== 'string') {
      return NextResponse.json({ error: 'Each post must have id and title strings' }, { status: 400 })
    }
  }

  const OWNER    = 'alijoharofficial'
  const REPO     = 'ai'
  const FILE     = 'data/posts.json'
  const apiUrl   = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE}`
  const ghHeaders = {
    Authorization:  `token ${GITHUB_TOKEN}`,
    Accept:         'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
  }

  try {
    const getRes  = await fetch(apiUrl, { headers: ghHeaders })
    const getJson = await getRes.json()
    if (!getRes.ok) return NextResponse.json({ error: 'Failed to read posts.json', detail: getJson }, { status: 502 })

    const encoded = Buffer.from(JSON.stringify(posts, null, 2)).toString('base64')
    const putRes  = await fetch(apiUrl, {
      method:  'PUT',
      headers: ghHeaders,
      body:    JSON.stringify({
        message: `Publish post: ${posts.at(-1)?.title ?? 'update'}`,
        content: encoded,
        sha:     getJson.sha,
      }),
    })
    const putJson = await putRes.json()
    if (!putRes.ok) return NextResponse.json({ error: 'Failed to write posts.json', detail: putJson }, { status: 502 })

    return NextResponse.json({ ok: true, commit: putJson.commit?.sha })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 })
  }
}
