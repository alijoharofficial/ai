import { promises as fs } from 'fs'
import path from 'path'
import Link from 'next/link'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'

export const metadata = {
  title: 'Blog — Ali Johar',
  description: 'AI marketing, automation, and growth insights from Ali Johar.',
}

interface Post {
  id: string; title: string; excerpt?: string; date?: string; tags?: string[]
}

async function getPosts(): Promise<Post[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
    return JSON.parse(raw)
  } catch { return [] }
}

export default async function BlogsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const posts = await getPosts()

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-[var(--text)] mb-3">Blog</h1>
            <p className="text-[var(--t2)]">AI marketing, automation, and growth insights.</p>
          </div>

          {posts.length === 0 ? (
            <p className="text-[var(--muted)]">No posts yet.</p>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => {
                const href = locale === 'en' ? `/blogs/${post.id}` : `/${locale}/blogs/${post.id}`
                return (
                  <Link
                    key={post.id}
                    href={href}
                    className="group block p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg3)] hover:border-[var(--accent)]/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        {post.tags?.[0] && (
                          <span className="inline-block px-2 py-0.5 rounded-md bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium mb-2">
                            {post.tags[0]}
                          </span>
                        )}
                        <h2 className="text-xl font-bold text-[var(--text)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                          {post.title}
                        </h2>
                        {post.excerpt && (
                          <p className="text-sm text-[var(--muted)] line-clamp-2">{post.excerpt}</p>
                        )}
                      </div>
                      <span className="text-[var(--accent)] text-lg flex-shrink-0 mt-1">→</span>
                    </div>
                    {post.date && (
                      <div className="mt-3 text-xs text-[var(--muted)]">{post.date}</div>
                    )}
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
