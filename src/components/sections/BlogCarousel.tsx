import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import fs from 'fs'
import path from 'path'

type Post = { id: string; title: string; date: string; summary?: string; tags?: string[] }

function getPosts(): Post[] {
  try {
    const f = path.join(process.cwd(), 'data', 'posts.json')
    return JSON.parse(fs.readFileSync(f, 'utf8')) as Post[]
  } catch {
    return []
  }
}

export default async function BlogCarousel({ locale }: { locale: string }) {
  const t     = await getTranslations('blogCarousel')
  const posts = getPosts().slice(0, 6)
  const blogHref = locale === 'en' ? '/blogs' : `/${locale}/blogs`

  if (posts.length === 0) return null

  return (
    <section id="blog" className="py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex items-end justify-between mb-10 reveal">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)] text-xs font-medium mb-4">
              {t('tag')}
            </div>
            <h2 className="font-serif" dangerouslySetInnerHTML={{ __html: t.raw('h2') as string }} />
          </div>
          <Link href={blogHref} className="text-sm text-[var(--accent)] hover:underline hidden sm:block">
            {t('viewAll')} →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal" style={{ animationDelay: '0.1s' }}>
          {posts.map(post => (
            <Link
              key={post.id}
              href={`${blogHref}/${post.id}`}
              className="card-lift bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 flex flex-col"
            >
              {post.tags?.[0] && (
                <span className="inline-flex self-start px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-medium mb-3">
                  {post.tags[0]}
                </span>
              )}
              <h3 className="font-semibold font-serif text-[var(--text)] mb-2 line-clamp-2 flex-1">
                {post.title}
              </h3>
              {post.summary && (
                <p className="text-xs text-[var(--text-muted)] line-clamp-2 mb-4">{post.summary}</p>
              )}
              <div className="text-xs text-[var(--text-muted)] mt-auto">
                {new Date(post.date).toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' })}
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden reveal">
          <Link href={blogHref} className="text-sm text-[var(--accent)] hover:underline">
            {t('viewAll')} →
          </Link>
        </div>
      </div>
    </section>
  )
}
