import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
        serif: ['var(--font-instrument)', 'Instrument Serif', 'serif'],
      },
      colors: {
        // All colours reference CSS tokens — never hardcode hex here
        bg:      'var(--bg)',
        bg2:     'var(--bg2)',
        bg3:     'var(--bg3)',
        bg4:     'var(--bg4)',
        border:  'var(--border)',
        text:    'var(--text)',
        muted:   'var(--muted)',
        soft:    'var(--soft)',
        t2:      'var(--t2)',
        t3:      'var(--t3)',
        accent:  'var(--accent)',
        'accent-h': 'var(--accent-h)',
        gold:    'var(--gold)',
        green:   'var(--green)',
      },
    },
  },
  plugins: [],
}

export default config
