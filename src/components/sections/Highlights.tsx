import { promises as fs } from 'fs'
import path from 'path'
import { getTranslations } from 'next-intl/server'

interface Highlight {
  order: number
  title: string
  text: string
}

async function getHighlights(): Promise<Highlight[]> {
  const raw = await fs.readFile(path.join(process.cwd(), 'content', 'highlights.json'), 'utf-8')
  const items = JSON.parse(raw) as Highlight[]
  return items.sort((a, b) => a.order - b.order)
}

export default async function Highlights() {
  const t = await getTranslations('highlightsSection')
  const items = await getHighlights()

  return (
    <section className="py-20 px-5 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-12 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3">
            {t('tag')}
          </span>
          <h2
            className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)]"
            dangerouslySetInnerHTML={{ __html: t.raw('h2') as string }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <div
              key={item.order}
              className="bg-[var(--surface-2)] border border-[var(--border)] rounded-2xl p-6 hover:border-[var(--accent)]/30 transition-colors"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="text-[var(--accent)] text-lg mb-3 select-none">✦</div>
              <h3 className="font-serif font-bold text-[var(--text)] mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
