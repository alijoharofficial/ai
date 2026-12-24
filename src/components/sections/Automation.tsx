import SectionHeader from '@/components/ui/SectionHeader'
import { automationCards } from '@/../content/results'

export default function Automation() {
  return (
    <section id="automation" className="py-24 bg-[var(--bg2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="AI Automation Impact"
          h2="Automating the Work Inside Your Business"
          subtitle="AI automation eliminates manual work across your entire operation. Real systems built for SMEs that saved hours weekly and eliminated costly errors."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {automationCards.map(card => (
            <div
              key={card.title}
              className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg3)] hover:border-[var(--gold)]/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--gold)]/10 flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L12 7H17L13 11L15 16L10 13L5 16L7 11L3 7H8L10 2Z" fill="var(--gold)" opacity="0.7" />
                </svg>
              </div>
              <h4 className="font-bold text-[var(--text)] mb-2">{card.title}</h4>
              <p className="text-sm text-[var(--t2)] mb-4 leading-relaxed">{card.description}</p>
              <div className="text-xs font-semibold text-[var(--gold)]">{card.metric}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
