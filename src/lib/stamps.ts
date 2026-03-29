import type { StampType } from '@/types'

const COUNTRY_MAP: Record<string, StampType> = {
  'india': 'india',
  'united states': 'usa',
  'us': 'usa',
  'usa': 'usa',
}

export function countryToStampType(country: string | null | undefined): StampType {
  if (!country) return 'world'
  return COUNTRY_MAP[country.toLowerCase()] ?? 'world'
}

export const STAMP_CONFIG: Record<StampType, { emoji: string; label: string; bg: string; border: string; text: string }> = {
  india: {
    emoji: '🦚',
    label: 'INDIA',
    bg: 'from-orange-400 to-amber-500',
    border: 'border-orange-600',
    text: 'text-white',
  },
  usa: {
    emoji: '🦅',
    label: 'U.S.A.',
    bg: 'from-blue-700 to-red-600',
    border: 'border-blue-900',
    text: 'text-white',
  },
  world: {
    emoji: '🌍',
    label: 'WORLD',
    bg: 'from-teal-500 to-slate-600',
    border: 'border-teal-700',
    text: 'text-white',
  },
}
