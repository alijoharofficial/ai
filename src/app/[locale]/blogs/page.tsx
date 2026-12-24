import { promises as fs } from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'

interface Post {
  id: string
  title: string
  summary?: string
  date?: string
  tags?: string[]
  type?: string
  status?: string
}

async function getPosts(): Promise<Post[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
    const all: Post[] = JSON.parse(raw)
    return all.filter(p => p.status === 'published')
  } catch { return [] }
}

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  return { title: t('blogs.title'), description: t('blogs.description') }
}

export default async function BlogsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'blogs' })
  const posts = await getPosts()

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3">
              {t('eyebrow')}
            </span>
            <h1
              className="font-serif text-4xl sm:text-5xl font-bold text-[var(--text)] mb-3"
              dangerouslySetInnerHTML={{ __html: t.raw('title') as string }}
            />
            <p className="text-[var(--text-muted)] text-lg">{t('subtitle')}</p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[var(--text)] font-semibold mb-2">{t('empty.title')}</p>
              <p className="text-sm text-[var(--text-muted)]">{t('empty.sub')}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => {
                const href = locale === 'en' ? `/blogs/${post.id}` : `/${locale}/blogs/${post.id}`
                return (
                  <a
                    key={post.id}
                    href={href}
                    className="group block p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)]/40 transition-colors"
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
                        {post.summary && (
                          <p className="text-sm text-[var(--text-muted)] line-clamp-2">{post.summary}</p>
                        )}
                      </div>
                      <span className="text-[var(--accent)] text-lg flex-shrink-0 mt-1">→</span>
                    </div>
                    {post.date && (
                      <div className="mt-3 text-xs text-[var(--text-muted)]">{post.date}</div>
                    )}
                  </a>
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
