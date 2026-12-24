import SectionHeader from '@/components/ui/SectionHeader'

const ROWS = [
  { metric: 'Cost per Lead',             before: '$40–$120',                  after: '$1.23–$7.62' },
  { metric: 'Monthly Lead Volume',       before: '10–30 leads',               after: '150–500+ leads' },
  { metric: 'Campaign ROAS',             before: '0.8×–1.2×',                 after: '2.5×–3.2×' },
  { metric: 'Lead Follow-up Speed',      before: '4–24 hours (manual)',        after: 'Instant (fully automated)' },
  { metric: 'Marketing Ops Hours/Week',  before: '15–25 hours',                after: '3–5 hours review only' },
  { metric: 'Internal Reporting',        before: '4 hrs/week manual entry',    after: 'Zero. Fully automated.' },
  { metric: 'Revenue Predictability',    before: 'Inconsistent, seasonal',     after: 'Predictable monthly growth' },
  { metric: 'Competitive Position',      before: 'Falling behind AI adopters', after: 'First-mover AI advantage' },
]

export default function BeforeAfter() {
  return (
    <section id="before-after" className="py-24 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Business Transformation"
          h2="Your SME, Before &amp; After AI"
          subtitle="What the real shift looks like when an SME implements AI marketing and automation together."
        />

        <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--bg3)]">
                <th className="text-left px-6 py-4 font-semibold text-[var(--text)]">Metric</th>
                <th className="text-left px-6 py-4 font-semibold text-[var(--before-after-minus)]">Before AI</th>
                <th className="text-left px-6 py-4 font-semibold text-[var(--before-after-plus)]">After AI</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.metric}
                  className={`border-t border-[var(--border)] ${i % 2 === 0 ? 'bg-[var(--bg)]' : 'bg-[var(--bg2)]'}`}
                >
                  <td className="px-6 py-4 font-medium text-[var(--text)]">{row.metric}</td>
                  <td className="px-6 py-4 text-[var(--muted)]">{row.before}</td>
                  <td className="px-6 py-4 font-semibold text-[var(--before-after-plus)]">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
