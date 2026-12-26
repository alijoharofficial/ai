import { promises as fs } from 'fs'
import path from 'path'
import { revalidatePath } from 'next/cache'
import type { CaseStudy, Post, SiteSection, ContactSubmission } from './types'
import { kvGet, kvSet, kvDel, kvSmembers, kvSadd, kvSrem } from './db'

const CS_DIR = path.join(process.cwd(), 'content', 'case-studies')
const POSTS_FILE = path.join(process.cwd(), 'data', 'posts.json')

// ── helpers ───────────────────────────────────────────────────────────────────

function kvAvailable(): boolean {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN)
}

function now() {
  return new Date().toISOString()
}

// ── Case Studies ──────────────────────────────────────────────────────────────

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  if (kvAvailable()) {
    const slugs = await kvSmembers('cs:index')
    if (slugs.length > 0) {
      const items = await Promise.all(slugs.map(s => kvGet<CaseStudy>(`cs:${s}`)))
      return (items.filter(Boolean) as CaseStudy[]).sort((a, b) => a.order - b.order)
    }
  }
  // file fallback
  const files = await fs.readdir(CS_DIR)
  const all = await Promise.all(
    files.filter(f => f.endsWith('.json')).map(async f => {
      const raw = await fs.readFile(path.join(CS_DIR, f), 'utf-8')
      return JSON.parse(raw) as CaseStudy
    })
  )
  return all.sort((a, b) => a.order - b.order)
}

export async function getPublishedCaseStudies(): Promise<CaseStudy[]> {
  const all = await getAllCaseStudies()
  return all.filter(c => c.published)
}

export async function getFeaturedCaseStudies(max = 6): Promise<CaseStudy[]> {
  const all = await getPublishedCaseStudies()
  return all.filter(c => c.featured).slice(0, max)
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  if (kvAvailable()) {
    const cs = await kvGet<CaseStudy>(`cs:${slug}`)
    if (cs) return cs
  }
  try {
    const raw = await fs.readFile(path.join(CS_DIR, `${slug}.json`), 'utf-8')
    return JSON.parse(raw) as CaseStudy
  } catch {
    return null
  }
}

export async function saveCaseStudy(cs: CaseStudy): Promise<void> {
  cs.updatedAt = now()
  if (kvAvailable()) {
    await kvSet(`cs:${cs.slug}`, cs)
    await kvSadd('cs:index', cs.slug)
  } else {
    await fs.writeFile(path.join(CS_DIR, `${cs.slug}.json`), JSON.stringify(cs, null, 2))
  }
  revalidatePath('/[locale]/case-studies', 'page')
  revalidatePath(`/[locale]/case-studies/${cs.slug}`, 'page')
  revalidatePath('/', 'page')
}

export async function deleteCaseStudy(slug: string): Promise<void> {
  if (kvAvailable()) {
    await kvDel(`cs:${slug}`)
    await kvSrem('cs:index', slug)
  } else {
    try { await fs.unlink(path.join(CS_DIR, `${slug}.json`)) } catch { /* ok */ }
  }
  revalidatePath('/[locale]/case-studies', 'page')
  revalidatePath('/', 'page')
}

// ── Posts ─────────────────────────────────────────────────────────────────────

export async function getAllPosts(): Promise<Post[]> {
  if (kvAvailable()) {
    const ids = await kvSmembers('posts:index')
    if (ids.length > 0) {
      const items = await Promise.all(ids.map(id => kvGet<Post>(`posts:${id}`)))
      return (items.filter(Boolean) as Post[]).sort((a, b) =>
        (b.date ?? '').localeCompare(a.date ?? '')
      )
    }
  }
  try {
    const raw = await fs.readFile(POSTS_FILE, 'utf-8')
    const posts = JSON.parse(raw) as Post[]
    return posts.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  } catch {
    return []
  }
}

export async function getPublishedPosts(): Promise<Post[]> {
  const all = await getAllPosts()
  return all.filter(p => p.status === 'published')
}

export async function getPost(slug: string): Promise<Post | null> {
  if (kvAvailable()) {
    // Posts are keyed by id which defaults to slug during migration/creation
    const p = await kvGet<Post>(`posts:${slug}`)
    if (p) return p
    // Fallback: scan all posts for slug match (handles id != slug case)
    const all = await getAllPosts()
    return all.find(p => p.slug === slug) ?? null
  }
  try {
    const raw = await fs.readFile(POSTS_FILE, 'utf-8')
    const posts = JSON.parse(raw) as Post[]
    return posts.find(p => p.slug === slug) ?? null
  } catch {
    return null
  }
}

export async function savePost(post: Post): Promise<void> {
  post.updatedAt = now()
  const id = post.id ?? post.slug
  if (kvAvailable()) {
    await kvSet(`posts:${id}`, post)
    await kvSadd('posts:index', id)
  } else {
    let posts: Post[] = []
    try { posts = JSON.parse(await fs.readFile(POSTS_FILE, 'utf-8')) } catch { /* ok */ }
    const idx = posts.findIndex(p => p.slug === post.slug)
    if (idx >= 0) posts[idx] = post
    else posts.unshift(post)
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2))
  }
  revalidatePath('/[locale]/insights', 'page')
  revalidatePath(`/[locale]/insights/${post.slug}`, 'page')
  revalidatePath('/', 'page')
}

export async function deletePost(slug: string): Promise<void> {
  const id = slug
  if (kvAvailable()) {
    await kvDel(`posts:${id}`)
    await kvSrem('posts:index', id)
  } else {
    let posts: Post[] = []
    try { posts = JSON.parse(await fs.readFile(POSTS_FILE, 'utf-8')) } catch { /* ok */ }
    posts = posts.filter(p => p.slug !== slug)
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2))
  }
  revalidatePath('/[locale]/insights', 'page')
  revalidatePath('/', 'page')
}

// ── Site Sections ─────────────────────────────────────────────────────────────

export async function getSection(key: string): Promise<SiteSection | null> {
  if (kvAvailable()) {
    return kvGet<SiteSection>(`sections:${key}`)
  }
  return null
}

export async function saveSection(section: SiteSection): Promise<void> {
  section.updatedAt = now()
  if (kvAvailable()) {
    await kvSet(`sections:${section.key}`, section)
    await kvSadd('sections:index', section.key)
  }
  revalidatePath('/', 'page')
}

// ── Contact Submissions ───────────────────────────────────────────────────────

export async function saveSubmission(sub: ContactSubmission): Promise<void> {
  if (kvAvailable()) {
    await kvSet(`submissions:${sub.id}`, sub)
    await kvSadd('submissions:index', sub.id)
  }
}

export async function getAllSubmissions(): Promise<ContactSubmission[]> {
  if (!kvAvailable()) return []
  const ids = await kvSmembers('submissions:index')
  if (!ids.length) return []
  const items = await Promise.all(ids.map(id => kvGet<ContactSubmission>(`submissions:${id}`)))
  return (items.filter(Boolean) as ContactSubmission[]).sort(
    (a, b) => b.createdAt.localeCompare(a.createdAt)
  )
}

export async function getSubmission(id: string): Promise<ContactSubmission | null> {
  if (!kvAvailable()) return null
  return kvGet<ContactSubmission>(`submissions:${id}`)
}

export async function markSubmissionRead(id: string): Promise<void> {
  if (!kvAvailable()) return
  const sub = await kvGet<ContactSubmission>(`submissions:${id}`)
  if (sub) {
    sub.read = true
    await kvSet(`submissions:${id}`, sub)
  }
}
