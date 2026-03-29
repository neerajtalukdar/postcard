import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest'
import { calcDelivery } from '@/lib/delivery'

describe('calcDelivery', () => {
  beforeAll(() => {
    vi.setSystemTime(new Date('2026-03-28T12:00:00Z'))
  })
  afterAll(() => { vi.useRealTimers() })

  it('returns minimum 1 day for very short distances', () => {
    const result = calcDelivery(100)
    expect(result.days).toBe(1)
  })

  it('returns 7 days for ~11200 km (Mumbai–New York)', () => {
    const result = calcDelivery(11200)
    expect(result.days).toBe(7)
  })

  it('caps at 14 days for very long distances', () => {
    const result = calcDelivery(50000)
    expect(result.days).toBe(14)
  })

  it('deliverAt is exactly days * 24h from now', () => {
    const result = calcDelivery(1600)
    const expected = new Date('2026-03-29T12:00:00Z')
    expect(result.deliverAt).toEqual(expected)
  })
})
