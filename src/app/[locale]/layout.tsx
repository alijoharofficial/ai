import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import HtmlLocale from '@/components/ui/HtmlLocale'
import LanguagePrompt from '@/components/ui/LanguagePrompt'
import type { Metadata } from 'next'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    alternates: {
      languages: {
        'x-default': 'https://alijohar.work',
        en: 'https://alijohar.work',
        ms: 'https://alijohar.work/ms',
        zh: 'https://alijohar.work/zh',
        ta: 'https://alijohar.work/ta',
        ar: 'https://alijohar.work/ar',
        es: 'https://alijohar.work/es',
        fr: 'https://alijohar.work/fr',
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ali Johar',
    url: 'https://alijohar.work',
    email: 'info@alijohar.work',
    jobTitle: 'AI Marketing & Automation Specialist',
    sameAs: ['https://www.linkedin.com/in/ali-johar-the-ai-expert/'],
  }

  return (
    <NextIntlClientProvider messages={messages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HtmlLocale />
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
      {locale === 'ta' && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600&display=swap"
        />
      )}
      <div id="locale-root" lang={locale} dir={isRtl ? 'rtl' : 'ltr'} style={{ display: 'contents' }}>
        {children}
        {locale !== 'en' && <LanguagePrompt />}
      </div>
    </NextIntlClientProvider>
  )
}
