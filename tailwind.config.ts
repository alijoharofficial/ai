import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        serif:   ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // All reference CSS tokens — no hardcoded hex allowed
        bg:              'var(--bg)',
        surface:         'var(--surface)',
        'surface-2':     'var(--surface-2)',
        text:            'var(--text)',
        'text-muted':    'var(--text-muted)',
        border:          'var(--border)',
        accent:          'var(--accent)',
        'accent-hover':  'var(--accent-hover)',
        'accent-soft':   'var(--accent-soft)',
        'accent-contrast':'var(--accent-contrast)',
        ring:            'var(--ring)',
        gold:            'var(--gold)',
        // Legacy aliases (some components still use these names)
        bg2:             'var(--surface)',
        bg3:             'var(--surface-2)',
        bg4:             'var(--border)',
        muted:           'var(--text-muted)',
        t2:              'var(--text-muted)',
      },
      boxShadow: {
        card: 'var(--shadow)',
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
      },
      maxWidth: {
        content: '1200px',
        prose:   '68ch',
      },
    },
  },
  plugins: [],
}

export default config
