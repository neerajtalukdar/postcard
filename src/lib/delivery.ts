const KM_PER_DAY = 1600
const MIN_DAYS = 1
const MAX_DAYS = 14

export function calcDelivery(distanceKm: number): { days: number; deliverAt: Date } {
  const days = Math.min(MAX_DAYS, Math.max(MIN_DAYS, Math.ceil(distanceKm / KM_PER_DAY)))
  const deliverAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000)
  return { days, deliverAt }
}
