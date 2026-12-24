import { promises as fs } from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/sections/Footer'
import BlogsGrid from '@/components/blogs/BlogsGrid'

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

  const labels = {
    catAll:     t('catAll'),
    catBlog:    t('catBlog'),
    catArticle: t('catArticle'),
    readMore:   t('readMore'),
    empty: {
      title:           t('empty.title'),
      sub:             t('empty.sub'),
      caseStudiesLink: t('empty.caseStudiesLink'),
      contactLink:     t('empty.contactLink'),
    },
  }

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

          <BlogsGrid posts={posts} locale={locale} labels={labels} />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
