import { createI18n } from 'vue-i18n'
import de from './de'
import en from './en'

const messages = { de, en }

export type Locale = keyof typeof messages

export const DEFAULT_LOCALE: Locale = 'en'

export function createAppI18n(locale: Locale) {
  return createI18n({ legacy: false, locale, fallbackLocale: DEFAULT_LOCALE, messages })
}
