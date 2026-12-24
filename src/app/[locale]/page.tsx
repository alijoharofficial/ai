import type { Metadata } from 'next'
import Navbar         from '@/components/nav/Navbar'
import Hero           from '@/components/sections/Hero'
import Marquee        from '@/components/sections/Marquee'
import Services       from '@/components/sections/Services'
import Process        from '@/components/sections/Process'
import Results        from '@/components/sections/Results'
import Automation     from '@/components/sections/Automation'
import BeforeAfter    from '@/components/sections/BeforeAfter'
import About          from '@/components/sections/About'
import BlogCarousel   from '@/components/sections/BlogCarousel'
import Booking        from '@/components/sections/Booking'
import Footer         from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Ali Johar — AI Marketing & Automation Consultant | Kuala Lumpur',
  description: 'AI-powered marketing systems that cut CPL, grow leads and maximise ROAS. Based in Kuala Lumpur. Book a free strategy call.',
}

type Props = {
  params: Promise<{ locale: string }>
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
        <About />
        <BlogCarousel locale={locale} />
        <Booking />
      </main>
      <Footer locale={locale} />
    </>
  )
}
