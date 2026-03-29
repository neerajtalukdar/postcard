import { NextResponse } from 'next/server'
import { geocodeAddress, reverseGeocode } from '@/lib/geocode'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()

  if (body.address) {
    const result = await geocodeAddress(body.address)
    if (!result) return NextResponse.json({ error: 'Address not found' }, { status: 422 })
    return NextResponse.json(result)
  }

  if (typeof body.lat === 'number' && typeof body.lng === 'number') {
    const result = await reverseGeocode(body.lat, body.lng)
    return NextResponse.json(result)
  }

  return NextResponse.json({ error: 'Provide address or lat/lng' }, { status: 400 })
}
