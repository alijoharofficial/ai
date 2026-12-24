const ITEMS = [
  'Google Ads', 'Meta Ads', 'AI Automation', 'GHL · Go High Level',
  'Lead Generation', 'GA4 & Attribution', 'Workflow Automation', 'CRM Systems',
  'AppSheet Apps', 'Zapier & Make', 'Funnel Optimization', 'AI Strategy', 'SME Growth',
]

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="bg-[var(--marquee-bg)] border-y border-[var(--border)] overflow-hidden py-4">
      <div className="flex gap-8 w-max animate-[marquee_30s_linear_infinite]">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-4 whitespace-nowrap text-sm font-medium text-[var(--muted)]">
            {item}
            <span className="w-1 h-1 rounded-full bg-[var(--accent)] inline-block" />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
