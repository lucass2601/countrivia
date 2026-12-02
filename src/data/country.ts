import type { Locale } from '@/i18n'

export interface Country {
  /** ISO 3166-1 alpha-2 code. Saved learning progress refers to it. */
  id: string
  name: Record<Locale, string>
}
