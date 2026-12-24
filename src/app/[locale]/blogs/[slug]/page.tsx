import { promises as fs } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'

interface Post {
  id: string; title: string; excerpt?: string; content?: string
  date?: string; tags?: string[]
}

async function getPost(id: string): Promise<Post | null> {
  try {
    const raw   = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
    const posts = JSON.parse(raw) as Post[]
    return posts.find(p => p.id === id) ?? null
  } catch { return null }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const blogsHref = locale === 'en' ? '/blogs' : `/${locale}/blogs`

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={blogsHref}
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors mb-8"
          >
            ← Back to Blog
          </Link>

          <article>
            {post.tags?.[0] && (
              <span className="inline-block px-2 py-0.5 rounded-md bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium mb-4">
                {post.tags[0]}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4">{post.title}</h1>
            {post.date && <div className="text-sm text-[var(--muted)] mb-8">{post.date}</div>}

            {post.content ? (
              <div
                className="prose prose-invert max-w-none text-[var(--t2)] leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : post.excerpt ? (
              <p className="text-[var(--t2)] leading-relaxed">{post.excerpt}</p>
            ) : null}
          </article>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
