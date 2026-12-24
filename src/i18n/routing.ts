import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'zh', 'es', 'ar', 'fr', 'ms'],
  defaultLocale: 'en',
  localePrefix: 'as-needed', // en has no prefix; others get /zh/, /es/, etc.
})
