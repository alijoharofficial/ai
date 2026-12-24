import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import type { Metadata } from 'next'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    alternates: {
      languages: {
        en:   'https://alijohar.work',
        zh:   'https://alijohar.work/zh',
        es:   'https://alijohar.work/es',
        ar:   'https://alijohar.work/ar',
        fr:   'https://alijohar.work/fr',
        ms:   'https://alijohar.work/ms',
      },
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  const messages = await getMessages()
  const isRtl    = locale === 'ar'

  return (
    <NextIntlClientProvider messages={messages}>
      {locale === 'ar' && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap"
        />
      )}
      {locale === 'zh' && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600&display=swap"
        />
      )}
      {/* lang/dir injected on <html> via script — this wrapper handles layout only */}
      <div id="locale-root" lang={locale} dir={isRtl ? 'rtl' : 'ltr'} style={{ display: 'contents' }}>
        {children}
      </div>
    </NextIntlClientProvider>
  )
}
