import type { CaseStudy, Post, SiteSection, ContactSubmission } from './types'

// Lazy-load kv to avoid crashing in dev without env vars
let _kv: import('@vercel/kv').VercelKV | null = null

async function kv() {
  if (_kv) return _kv
  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) return null
  const { kv: client } = await import('@vercel/kv')
  _kv = client
  return _kv
}

export async function kvGet<T>(key: string): Promise<T | null> {
  const client = await kv()
  if (!client) return null
  return client.get<T>(key)
}

export async function kvSet<T>(key: string, value: T): Promise<void> {
  const client = await kv()
  if (!client) return
  await client.set(key, value)
}

export async function kvDel(key: string): Promise<void> {
  const client = await kv()
  if (!client) return
  await client.del(key)
}

export async function kvSmembers(key: string): Promise<string[]> {
  const client = await kv()
  if (!client) return []
  return client.smembers(key)
}

export async function kvSadd(key: string, ...members: string[]): Promise<void> {
  const client = await kv()
  if (!client) return
  await client.sadd(key, members[0], ...members.slice(1))
}

export async function kvSrem(key: string, member: string): Promise<void> {
  const client = await kv()
  if (!client) return
  await client.srem(key, member)
}

export type { CaseStudy, Post, SiteSection, ContactSubmission }
