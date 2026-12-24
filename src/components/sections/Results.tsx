import SectionHeader from '@/components/ui/SectionHeader'
import { caseStudies } from '@/../content/results'

export default function Results() {
  return (
    <section id="results" className="py-24 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Client Results"
          h2="Real Numbers from Real Campaigns"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map(cs => (
            <div
              key={cs.company}
              className="p-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] hover:border-[var(--accent)]/40 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wider">{cs.country}</div>
                  <div className="font-bold text-[var(--text)]">{cs.company}</div>
                </div>
                <div className="text-3xl font-black text-[var(--accent)]">{cs.metric}</div>
              </div>
              <div className="text-xs font-semibold text-[var(--accent)] mb-1">{cs.unit}</div>
              <p className="text-sm text-[var(--t2)] mb-4 leading-relaxed">{cs.description}</p>
              <div className="inline-flex px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium">
                {cs.pill}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
