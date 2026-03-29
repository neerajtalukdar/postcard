import { describe, it, expect } from 'vitest'
import { countryToStampType, STAMP_CONFIG } from '@/lib/stamps'

describe('countryToStampType', () => {
  it('returns india for India', () => {
    expect(countryToStampType('India')).toBe('india')
  })

  it('returns usa for United States', () => {
    expect(countryToStampType('United States')).toBe('usa')
  })

  it('returns world for any other country', () => {
    expect(countryToStampType('United Kingdom')).toBe('world')
    expect(countryToStampType('France')).toBe('world')
    expect(countryToStampType('Australia')).toBe('world')
  })

  it('returns world for null/undefined country', () => {
    expect(countryToStampType(null)).toBe('world')
    expect(countryToStampType(undefined)).toBe('world')
  })

  it('is case insensitive', () => {
    expect(countryToStampType('india')).toBe('india')
    expect(countryToStampType('UNITED STATES')).toBe('usa')
  })
})

describe('STAMP_CONFIG', () => {
  it('has entries for all stamp types', () => {
    expect(STAMP_CONFIG.india).toBeDefined()
    expect(STAMP_CONFIG.usa).toBeDefined()
    expect(STAMP_CONFIG.world).toBeDefined()
  })
})
