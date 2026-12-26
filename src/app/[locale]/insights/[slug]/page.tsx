import { promises as fs } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'
import { buildAlternates } from '@/lib/hreflang'

interface Post {
  id: string
  title: string
  slug: string
  type?: string
  date?: string
  summary?: string
  content?: string
  read_time?: number
  tags?: string[]
  status?: string
  meta_title?: string
  meta_description?: string
  title_ms?: string
  summary_ms?: string
  content_ms?: string
}

async function getAllPosts(): Promise<Post[]> {
  const raw = await fs.readFile(path.join(process.cwd(), 'data', 'posts.json'), 'utf-8')
  return JSON.parse(raw) as Post[]
}

async function getPost(slug: string): Promise<Post | null> {
  const posts = await getAllPosts()
  return posts.find(p => p.slug === slug && p.status === 'published') ?? null
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  try {
    const posts = await getAllPosts()
    const locales = ['en', 'ms', 'zh', 'ta', 'ar', 'es', 'fr']
    return posts
      .filter(p => p.status === 'published')
      .flatMap(p => locales.map(locale => ({ locale, slug: p.slug })))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.summary,
    robots: { index: true, follow: true },
    ...buildAlternates(`/insights/${slug}`),
  }
}

function readingTime(content?: string): number {
  if (!content) return 1
  const words = content.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch {
    return dateStr
  }
}

export default async function InsightPostPage({ params }: Props) {
  const { locale, slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const backHref = locale === 'en' ? '/case-studies#insights' : `/${locale}/case-studies#insights`

  // Use locale-specific fields when available (ms translations added by task 5)
  const displayTitle   = (locale === 'ms' && post.title_ms)   ? post.title_ms   : post.title
  const displaySummary = (locale === 'ms' && post.summary_ms) ? post.summary_ms : post.summary
  const displayContent = (locale === 'ms' && post.content_ms) ? post.content_ms : post.content

  const mins = post.read_time ?? readingTime(displayContent)
  const typeBadge = post.type === 'article' ? 'Article' : 'Blog'
  const badgeClass = post.type === 'article'
    ? 'bg-[var(--badge-article)] text-[var(--badge-article-t)]'
    : 'bg-[var(--badge-insight)] text-[var(--badge-insight-t)]'

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-24 pb-20 min-h-screen">
        <div className="max-w-[68ch] mx-auto px-5 sm:px-8">
          {/* Back link */}
          <Link
            href={backHref}
            className="inline-flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors mb-10"
          >
            ← Back to Insights
          </Link>

          {/* Header */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold ${badgeClass}`}>
                {typeBadge}
              </span>
              {mins > 0 && (
                <span className="text-xs text-[var(--text-muted)]">{mins} min read</span>
              )}
              {post.date && (
                <span className="text-xs text-[var(--text-muted)]">{formatDate(post.date)}</span>
              )}
            </div>
            <h1 className="mb-4">{displayTitle}</h1>
            {displaySummary && (
              <p className="text-lg text-[var(--text-muted)] leading-relaxed">{displaySummary}</p>
            )}
          </header>

          <hr className="border-[var(--border)] mb-10" />

          {/* Body */}
          {displayContent ? (
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: displayContent }}
            />
          ) : (
            <p className="text-[var(--text-muted)]">Content coming soon.</p>
          )}

          <hr className="border-[var(--border)] mt-12 mb-10" />

          {/* CTA */}
          <div className="bg-[var(--surface-2)] border border-[var(--border)] rounded-2xl p-8 text-center">
            <h2 className="mb-3" style={{ fontSize: '1.35rem', letterSpacing: '-0.01em' }}>
              Ready to put this into practice?
            </h2>
            <p className="text-[var(--text-muted)] mb-6 max-w-md mx-auto">
              Book a free strategy call or reach out directly — no sales pitch, just a straight conversation about what will move the needle for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={locale === 'en' ? '/#booking' : `/${locale}/#booking`}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors"
              >
                Book a free call
              </a>
              <a
                href="mailto:info@alijohar.work"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-muted)] hover:text-[var(--accent)] font-medium text-sm transition-colors"
              >
                info@alijohar.work
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
