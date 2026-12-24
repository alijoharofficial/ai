import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getLocale } from 'next-intl/server'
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
  const isRtl = locale === 'ar'
  return {
    alternates: {
      languages: {
        en: 'https://alijohar.work',
        zh: 'https://alijohar.work/zh',
        es: 'https://alijohar.work/es',
        ar: 'https://alijohar.work/ar',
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

  return (
    <NextIntlClientProvider messages={messages}>
      <div lang={locale} dir={isRtl ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </NextIntlClientProvider>
  )
}
