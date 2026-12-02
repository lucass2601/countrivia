import { describe, expect, it } from 'vitest'
import { countries } from './countries'

describe('countries', () => {
  it('has exactly 195 entries', () => {
    expect(countries).toHaveLength(195)
  })

  it.each(countries)('$id has a German name', ({ name }) => {
    expect(name.de).toMatch(/\S/)
  })

  it.each(countries)('$id has an English name', ({ name }) => {
    expect(name.en).toMatch(/\S/)
  })
})
