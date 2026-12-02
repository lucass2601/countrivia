import { writeFileSync } from 'node:fs'
import territoryContainment from 'cldr-core/supplemental/territoryContainment.json' with { type: 'json' }
import germanNames from 'cldr-localenames-full/main/de/territories.json' with { type: 'json' }
import englishNames from 'cldr-localenames-full/main/en/territories.json' with { type: 'json' }
import type { Country } from '@/data/country'

const OUTPUT_FILE = new URL('../src/data/generated/countries.json', import.meta.url)

const { UN } = territoryContainment.supplemental.territoryContainment
const COUNTRY_IDS = [...UN._contains, 'PS', 'VA'].sort()

const territoryNames: Record<keyof Country['name'], Record<string, string>> = {
  de: germanNames.main.de.localeDisplayNames.territories,
  en: englishNames.main.en.localeDisplayNames.territories,
}

const countries = COUNTRY_IDS.map(createCountry)
writeFileSync(OUTPUT_FILE, `${JSON.stringify(countries, null, 2)}\n`)

function createCountry(id: string): Country {
  const de = territoryNames.de[id]
  const en = territoryNames.en[id]
  if (!de || !en) throw new Error(`CLDR lacks a German or English name for ${id}`)

  return { id, name: { de, en } }
}
