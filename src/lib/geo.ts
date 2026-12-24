export const COUNTRY_TO_LOCALE: Record<string, string> = {
  // Malay-speaking
  MY: 'ms', BN: 'ms',
  // Chinese-speaking
  CN: 'zh', TW: 'zh', HK: 'zh', SG: 'zh', MO: 'zh',
  // Arabic-speaking
  SA: 'ar', AE: 'ar', EG: 'ar', JO: 'ar', KW: 'ar', QA: 'ar', BH: 'ar',
  OM: 'ar', YE: 'ar', IQ: 'ar', SY: 'ar', LB: 'ar', LY: 'ar', TN: 'ar',
  MA: 'ar', DZ: 'ar', SD: 'ar',
  // Spanish-speaking
  ES: 'es', MX: 'es', CO: 'es', AR: 'es', CL: 'es', PE: 'es', VE: 'es',
  EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
  SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  // French-speaking
  FR: 'fr', BE: 'fr', CH: 'fr', CA: 'fr', LU: 'fr', MC: 'fr',
  SN: 'fr', CI: 'fr', CM: 'fr', MG: 'fr', ML: 'fr', BF: 'fr',
}

export function countryToLocale(country: string | null | undefined): string {
  if (!country) return 'en'
  return COUNTRY_TO_LOCALE[country.toUpperCase()] ?? 'en'
}

const BOT_RE = /bot|crawl|spider|slurp|mediapartners|google|bingbot|yandex|baidu/i
export function isBot(ua: string | null | undefined): boolean {
  return BOT_RE.test(ua ?? '')
}
