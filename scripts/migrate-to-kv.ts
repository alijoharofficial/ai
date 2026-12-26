/**
 * One-time migration: load content files → Vercel KV.
 * Usage:  npx tsx scripts/migrate-to-kv.ts
 * Requires KV_REST_API_URL and KV_REST_API_TOKEN in environment (or .env.local).
 */

import { promises as fs } from 'fs'
import path from 'path'

const CS_DIR  = path.join(process.cwd(), 'content', 'case-studies')
const POSTS_FILE = path.join(process.cwd(), 'data', 'posts.json')

async function main() {
  const url   = process.env.KV_REST_API_URL
  const token = process.env.KV_REST_API_TOKEN
  if (!url || !token) {
    console.error('KV_REST_API_URL and KV_REST_API_TOKEN must be set')
    process.exit(1)
  }

  const { kv } = await import('@vercel/kv')

  // Case studies
  console.log('Migrating case studies…')
  const files = await fs.readdir(CS_DIR)
  for (const f of files.filter(x => x.endsWith('.json'))) {
    const raw = await fs.readFile(path.join(CS_DIR, f), 'utf-8')
    const cs  = JSON.parse(raw)
    await kv.set(`cs:${cs.slug}`, cs)
    await kv.sadd('cs:index', cs.slug)
    console.log(`  ✓ cs:${cs.slug}`)
  }

  // Posts
  console.log('Migrating posts…')
  const postsRaw = await fs.readFile(POSTS_FILE, 'utf-8')
  const posts = JSON.parse(postsRaw) as Array<{ id?: string; slug: string }>
  for (const p of posts) {
    const id = p.id ?? p.slug
    await kv.set(`posts:${id}`, p)
    await kv.sadd('posts:index', id)
    console.log(`  ✓ posts:${id}`)
  }

  console.log('Migration complete.')
}

main().catch(err => { console.error(err); process.exit(1) })
