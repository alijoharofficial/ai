import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'

const MARKETS = [
  { flag: '🇺🇸', label: 'United States' },
  { flag: '🇬🇧', label: 'United Kingdom' },
  { flag: '🇦🇪', label: 'UAE' },
  { flag: '🇩🇰', label: 'Denmark' },
  { flag: '🇵🇰', label: 'Canada' },
  { flag: '🇲🇾', label: 'Malaysia' },
]

const CERTS = [
  'Google Search Ads Certified',
  'Google Display Ads Certified',
  'Google Video Ads Certified',
  'Google Shopping Certified',
  'Fundamentals of Digital Marketing by Google',
  'Generative AI for Educators by Google',
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-[var(--bg2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Photo */}
          <div className="relative">
            <div className="relative w-full aspect-[4/5] max-w-sm rounded-2xl overflow-hidden border border-[var(--accent)]/20 bg-[var(--bg3)]">
              <Image
                src="/images/ali-johar-photo-2.jpg"
                alt="Ali Johar"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="absolute top-6 right-0 lg:-right-6 px-4 py-3 rounded-xl bg-[var(--bg3)] border border-[var(--border)] shadow-xl">
              <div className="text-3xl font-black text-[var(--accent)]">10+</div>
              <div className="text-xs text-[var(--muted)]">Years Experience</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionHeader
              tag="The Person Behind the Strategy"
              h2="Ali Johar — Your AI Growth Partner"
            />

            <p className="text-[var(--t2)] leading-relaxed mb-6">
              I&apos;m Ali Johar, an AI Marketing Automation Specialist with over 10 years of experience working with brands across the US, UK, UAE, Denmark, and Canada. My work sits at the crossroads of performance marketing and intelligent automation.
            </p>
            <p className="text-[var(--t2)] leading-relaxed mb-8">
              I&apos;ve built CRM ecosystems in Go High Level for over 1,000 clinic locations, managed more than 1,000 ad accounts across Google, Meta, and TikTok, and designed multi-channel automation that runs across email, SMS, and WhatsApp. I&apos;ve led teams of over 20 specialists and have a habit of turning raw performance data into strategy that actually moves the needle.
            </p>

            {/* Markets */}
            <div className="flex flex-wrap gap-2 mb-8">
              {MARKETS.map(m => (
                <span
                  key={m.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg3)] text-sm text-[var(--t2)]"
                >
                  <span>{m.flag}</span>
                  {m.label}
                </span>
              ))}
            </div>

            {/* Certifications */}
            <div className="border-t border-[var(--border)] pt-6">
              <div className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wider mb-3">Certifications</div>
              <div className="flex flex-wrap gap-2">
                {CERTS.map(cert => (
                  <span
                    key={cert}
                    className="inline-flex px-2.5 py-1 rounded-md bg-[var(--bg4)] text-xs text-[var(--t2)]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#booking"
              className="mt-8 inline-flex px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white font-semibold transition-colors"
            >
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
