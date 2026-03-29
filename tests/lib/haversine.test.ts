import { describe, it, expect } from 'vitest'
import { haversine } from '@/lib/haversine'

describe('haversine', () => {
  it('returns 0 for identical coordinates', () => {
    expect(haversine(51.5, -0.1, 51.5, -0.1)).toBe(0)
  })

  it('calculates Mumbai to New York as ~12500 km', () => {
    const dist = haversine(19.07, 72.87, 40.71, -74.0)
    expect(dist).toBeGreaterThan(12000)
    expect(dist).toBeLessThan(13000)
  })

  it('calculates Delhi to Bangalore as ~1740 km', () => {
    const dist = haversine(28.61, 77.2, 12.97, 77.59)
    expect(dist).toBeGreaterThan(1600)
    expect(dist).toBeLessThan(1900)
  })

  it('returns a positive number for any valid coords', () => {
    expect(haversine(0, 0, 1, 1)).toBeGreaterThan(0)
  })
})
