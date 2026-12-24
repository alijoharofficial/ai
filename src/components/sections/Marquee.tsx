import { getTranslations } from 'next-intl/server'

export default async function Marquee() {
  const t     = await getTranslations('marquee')
  const items = t.raw('items') as string[]
  const all   = [...items, ...items] // doubled for seamless loop

  return (
    <section aria-label={t('ariaLabel')} className="py-6 overflow-hidden bg-[var(--surface-2)] border-y border-[var(--border)]">
      <style>{`
        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 30s linear infinite;
        }
        .marquee-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>

      <div className="relative">
        <div className="marquee-track">
          {all.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-6 mx-6 text-sm font-medium text-[var(--text-muted)] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] inline-block flex-shrink-0" aria-hidden />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
