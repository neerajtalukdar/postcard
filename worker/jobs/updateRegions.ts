import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const GEOCODING_BASE = 'https://maps.googleapis.com/maps/api/geocode/json'

export async function updateRegions(): Promise<void> {
  const { data: inTransit } = await supabase
    .from('postcards')
    .select('id, sender_lat, sender_lng, recipient_lat, recipient_lng, sent_at, deliver_at')
    .eq('status', 'in_transit')

  if (!inTransit?.length) return

  for (const p of inTransit) {
    const sentAt = new Date(p.sent_at).getTime()
    const deliverAt = new Date(p.deliver_at).getTime()
    const fraction = Math.min(1, Math.max(0, (Date.now() - sentAt) / (deliverAt - sentAt)))

    const lat = p.sender_lat + (p.recipient_lat - p.sender_lat) * fraction
    const lng = p.sender_lng + (p.recipient_lng - p.sender_lng) * fraction

    const url = `${GEOCODING_BASE}?latlng=${lat},${lng}&key=${process.env.GOOGLE_GEOCODING_API_KEY}&result_type=country|administrative_area_level_1`
    try {
      const res = await fetch(url)
      const data = await res.json()
      if (data.status === 'OK' && data.results.length) {
        const region = data.results[0].address_components
          .find((c: { types: string[]; long_name: string }) => c.types.includes('country'))?.long_name ?? null
        await supabase.from('postcards').update({ current_region: region ? `Over ${region}` : null }).eq('id', p.id)
      }
    } catch {
      // non-fatal — skip this postcard
    }
  }
}
