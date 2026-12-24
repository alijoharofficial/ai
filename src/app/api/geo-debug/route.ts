import { NextRequest, NextResponse } from 'next/server'

const COUNTRY_MAP: Record<string, string> = {
  MY: 'ms', BN: 'ms',
  CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',
  SA: 'ar', AE: 'ar', QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar',
  JO: 'ar', LB: 'ar', SY: 'ar', IQ: 'ar', YE: 'ar', LY: 'ar',
  TN: 'ar', DZ: 'ar', MA: 'ar', EG: 'ar',
  ES: 'es', MX: 'es', CO: 'es', AR: 'es', PE: 'es', VE: 'es',
  CL: 'es', EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es',
  HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  FR: 'fr', BE: 'fr', CH: 'fr', LU: 'fr', MC: 'fr', CI: 'fr',
  SN: 'fr', ML: 'fr', NE: 'fr', BF: 'fr', GN: 'fr', TG: 'fr',
  BJ: 'fr', CM: 'fr', CF: 'fr', TD: 'fr', CG: 'fr', CD: 'fr',
  GA: 'fr', MG: 'fr', MR: 'fr',
}

const ACCEPT_LANG_MAP: Record<string, string> = {
  ms: 'ms', zh: 'zh', ta: 'ta', ar: 'ar', es: 'es', fr: 'fr',
}

function localeFromAcceptLanguage(header: string | null): string | null {
  if (!header) return null
  const langs = header.split(',').map(l => l.split(';')[0].trim().toLowerCase().split('-')[0])
  for (const lang of langs) {
    if (ACCEPT_LANG_MAP[lang]) return ACCEPT_LANG_MAP[lang]
  }
  return null
}

export async function GET(req: NextRequest) {
  const country = (req.headers.get('x-vercel-ip-country') ?? '').toUpperCase() || null
  const acceptLanguage = req.headers.get('accept-language')
  const cookieLang = req.cookies.get('NEXT_LOCALE')?.value ?? null
  const ua = req.headers.get('user-agent') ?? ''
  const isBot = /bot|crawler|spider|crawling|googlebot|bingbot/i.test(ua)

  let resolvedLang = 'en'
  let langSource = 'default'
  let reason = 'No signal matched → defaulting to en'

  if (isBot) {
    resolvedLang = 'en'
    langSource = 'bot'
    reason = 'User-Agent identified as bot → serving en'
  } else if (cookieLang && ACCEPT_LANG_MAP[cookieLang] || cookieLang === 'en') {
    resolvedLang = cookieLang
    langSource = 'cookie'
    reason = `NEXT_LOCALE cookie = ${cookieLang}`
  } else if (country && COUNTRY_MAP[country]) {
    resolvedLang = COUNTRY_MAP[country]
    langSource = 'ip'
    reason = `IP country ${country} → ${resolvedLang}`
  } else if (country) {
    const browserLocale = localeFromAcceptLanguage(acceptLanguage)
    if (browserLocale) {
      resolvedLang = browserLocale
      langSource = 'accept-language'
      reason = `Country ${country} not mapped, Accept-Language matched ${browserLocale}`
    } else {
      reason = `Country ${country} not mapped, no Accept-Language match → en`
    }
  } else {
    const browserLocale = localeFromAcceptLanguage(acceptLanguage)
    if (browserLocale) {
      resolvedLang = browserLocale
      langSource = 'accept-language'
      reason = `No IP country header, Accept-Language matched ${browserLocale}`
    }
  }

  return NextResponse.json({
    country: country || null,
    cookieLang,
    langSource,
    acceptLanguage,
    resolvedLang,
    reason,
    middlewareRan: true,
  })
}
