import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { buildAlternates } from '@/lib/hreflang'
import Navbar          from '@/components/nav/Navbar'
import Hero            from '@/components/sections/Hero'
import Marquee         from '@/components/sections/Marquee'
import Services        from '@/components/sections/Services'
import Process         from '@/components/sections/Process'
import Results         from '@/components/sections/Results'
import Automation      from '@/components/sections/Automation'
import BeforeAfter     from '@/components/sections/BeforeAfter'
import SelectedWork    from '@/components/sections/SelectedWork'
import About           from '@/components/sections/About'
import Booking         from '@/components/sections/Booking'
import Footer          from '@/components/sections/Footer'
import LanguagePrompt  from '@/components/ui/LanguagePrompt'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    title:       t('home.title'),
    description: t('home.description'),
    ...buildAlternates('/'),
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params

  return (
    <>
      <Navbar locale={locale} />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Results />
        <Automation />
        <BeforeAfter />
        <SelectedWork locale={locale} />
        <About />
        <Booking />
      </main>
      <Footer locale={locale} />
      <LanguagePrompt />
    </>
  )
}
