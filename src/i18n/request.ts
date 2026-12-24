import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  if (!locale || !routing.locales.includes(locale as (typeof routing.locales)[number])) {
    locale = routing.defaultLocale
  }

  const localeMessages = (await import(`./messages/${locale}.json`)).default
  const messages = locale !== 'en'
    ? { ...(await import('./messages/en.json')).default, ...localeMessages }
    : localeMessages

  return {
    locale,
    messages,
  }
})
