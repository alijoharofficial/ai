'use client'

interface SectionHeaderProps {
  tag?: string
  h2: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeader({ tag, h2, subtitle, center }: SectionHeaderProps) {
  return (
    <div className={`mb-12${center ? ' text-center' : ''}`}>
      {tag && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--bg3)] text-[var(--muted)] text-xs font-medium uppercase tracking-wider mb-4">
          {tag}
        </div>
      )}
      <h2
        className="text-3xl sm:text-4xl font-bold text-[var(--text)] leading-tight"
        dangerouslySetInnerHTML={{ __html: h2 }}
      />
      {subtitle && (
        <p className="mt-4 text-[var(--t2)] text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
