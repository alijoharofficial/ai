import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'zh', 'es', 'ar', 'fr'],
  defaultLocale: 'en',
  localePrefix: 'as-needed', // en has no prefix; others get /zh/, /es/, etc.
})
