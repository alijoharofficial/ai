import { promises as fs } from 'fs'
import path from 'path'
import Link from 'next/link'

interface Post {
  id: string
  title: string
  excerpt?: string
  content?: string
  date?: string
  tags?: string[]
}

async function getRecentPosts(locale: string): Promise<Post[]> {
  try {
    const dataPath = path.join(process.cwd(), 'data', 'posts.json')
    const raw  = await fs.readFile(dataPath, 'utf-8')
    const all  = JSON.parse(raw) as Post[]
    return all.slice(0, 3)
  } catch {
    return []
  }
}

export default async function BlogCarousel({ locale }: { locale: string }) {
  const posts    = await getRecentPosts(locale)
  const blogHref = locale === 'en' ? '/blogs' : `/${locale}/blogs`

  if (posts.length === 0) return null

  return (
    <section id="blog" className="py-24 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--bg3)] text-[var(--muted)] text-xs font-medium uppercase tracking-wider mb-3">
              Blog
            </div>
            <h2 className="text-3xl font-bold text-[var(--text)]">Latest Insights</h2>
          </div>
          <Link
            href={blogHref}
            className="text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            All Posts →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => {
            const postHref = locale === 'en'
              ? `/blogs/${post.id}`
              : `/${locale}/blogs/${post.id}`
            return (
              <Link
                key={post.id}
                href={postHref}
                className="group p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg3)] hover:border-[var(--accent)]/40 transition-colors block"
              >
                {post.tags?.[0] && (
                  <span className="inline-block px-2 py-0.5 rounded-md bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium mb-3">
                    {post.tags[0]}
                  </span>
                )}
                <h3 className="font-bold text-[var(--text)] mb-2 group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="text-sm text-[var(--muted)] line-clamp-3 mb-4">{post.excerpt}</p>
                )}
                <div className="text-xs text-[var(--muted)]">{post.date || ''}</div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
