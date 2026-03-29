import { describe, it, expect } from 'vitest'
import { generateShareToken } from '@/lib/share-token'

describe('generateShareToken', () => {
  it('returns a 32-character string', () => {
    expect(generateShareToken()).toHaveLength(32)
  })

  it('uses only URL-safe characters', () => {
    const token = generateShareToken()
    expect(token).toMatch(/^[A-Za-z0-9_-]{32}$/)
  })

  it('generates unique tokens', () => {
    const a = generateShareToken()
    const b = generateShareToken()
    expect(a).not.toBe(b)
  })
})
