import SectionHeader from '@/components/ui/SectionHeader'

const STEPS = [
  { num: '01', title: 'Business & AI Audit',       desc: 'Deep review of your marketing, tech stack, and processes to find the highest-impact AI opportunities.' },
  { num: '02', title: 'Strategy & Architecture',   desc: 'Custom AI marketing and automation blueprint aligned to your revenue goals and team capacity.' },
  { num: '03', title: 'Build & Deploy',            desc: 'Campaigns, CRM automations, and workflows built and launched, fully configured and integrated.' },
  { num: '04', title: 'Optimize & Scale',          desc: 'AI continuously tests and reallocates. Clear weekly reports showing revenue impact, not vanity metrics.' },
  { num: '05', title: 'Transfer & Compound',       desc: 'Your team is trained, systems documented, and you own the machine for long-term compounding growth.' },
  { num: '06', title: 'Measure & Report',          desc: 'Monthly performance reviews with clear ROI reporting so every decision is backed by data, not guesswork.' },
]

export default function Process() {
  return (
    <section id="process" className="py-24 bg-[var(--bg2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="How It Works"
          h2="A Structured Path from Audit to AI-Powered Growth"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="relative p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg3)] hover:border-[var(--accent)]/40 transition-colors"
            >
              <div className="text-4xl font-black text-[var(--accent)]/20 absolute top-4 right-6">{step.num}</div>
              <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-3">{step.num}</div>
              <h4 className="text-lg font-bold text-[var(--text)] mb-2">{step.title}</h4>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{step.desc}</p>
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-[var(--border)]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
