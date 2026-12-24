import { NextRequest, NextResponse } from 'next/server'
import { countryToLocale } from '@/lib/geo'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const simulatedCountry = searchParams.get('country')

  const country = simulatedCountry ?? req.headers.get('x-vercel-ip-country') ?? null
  const acceptLanguage = req.headers.get('accept-language') ?? null
  const cookieLang = req.cookies.get('lang')?.value ?? null
  const ipLocale = countryToLocale(country)

  let langSource: string
  let resolvedLang: string
  let reason: string

  if (cookieLang) {
    langSource = 'cookie'
    resolvedLang = cookieLang
    reason = `lang cookie is set to "${cookieLang}"`
  } else if (country && ipLocale !== 'en') {
    langSource = 'ip'
    resolvedLang = ipLocale
    reason = `country "${country}" maps to locale "${ipLocale}"`
  } else if (acceptLanguage) {
    langSource = 'accept-language'
    const primary = acceptLanguage.split(',')[0].split(';')[0].split('-')[0].trim()
    resolvedLang = primary
    reason = `Accept-Language header: "${acceptLanguage}"`
  } else {
    langSource = 'default'
    resolvedLang = 'en'
    reason = 'no signals found, defaulting to English'
  }

  return NextResponse.json({
    country,
    acceptLanguage,
    cookieLang,
    langSource,
    resolvedLang,
    reason,
    ...(simulatedCountry ? { simulated: true } : {}),
  })
}
