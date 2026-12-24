import Image from 'next/image'

const STATS = [
  { val: '10 +', label: 'Years Experience', sub: 'Marketing & Automation' },
  { val: '20 ×', label: 'ROAS',             sub: 'Curl by M · Sweden' },
  { val: '$1.23', label: 'Cost per Lead',   sub: 'Build-A-Bear · Sweden' },
  { val: '500 +', label: 'Leads in 30 Days', sub: 'The Joint · USA' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-[var(--bg)] to-[var(--bg2)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--accent)]/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg3)] text-[var(--muted)] text-xs font-medium mb-6">
              AI Marketing &amp; Automation Consultant · Kuala Lumpur
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text)] leading-tight mb-6">
              I Help Businesses Grow with{' '}
              <em className="not-italic text-[var(--hero-em)] font-serif">AI Marketing and Smarter Automation</em>
            </h1>

            <p className="text-lg text-[var(--t2)] leading-relaxed mb-8 max-w-xl">
              Whether you need sharper paid media, smarter lead generation, or a full automation system built from the ground up, I help growing businesses run more efficiently and spend less to acquire more customers. You don&apos;t need an enterprise budget to get enterprise results.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href="#booking"
                className="px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white font-semibold transition-colors"
              >
                Book Free Consultation
              </a>
              <a
                href="#results"
                className="px-6 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg3)] hover:bg-[var(--bg4)] text-[var(--text)] font-semibold transition-colors"
              >
                View Results
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map(s => (
                <div key={s.label} className="text-center sm:text-left">
                  <div className="text-2xl font-bold text-[var(--text)]">{s.val}</div>
                  <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wide">{s.label}</div>
                  <div className="text-xs text-[var(--muted)]">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: photo */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
              <div className="absolute inset-0 rounded-2xl overflow-hidden border border-[var(--accent)]/20 bg-[var(--bg3)]">
                <Image
                  src="/images/ali-johar-photo-1.jpg"
                  alt="Ali Johar"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              {/* Plate overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[var(--overlay-bg)] backdrop-blur-sm border border-[var(--border)]">
                <div className="font-bold text-[var(--text)]">Ali Johar</div>
                <div className="text-sm text-[var(--t2)]">AI Growth Partner</div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--green)]/15 text-[var(--green)] text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse" />
                  Available for Projects
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
