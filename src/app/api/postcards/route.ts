import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { haversine } from '@/lib/haversine'
import { countryToStampType } from '@/lib/stamps'
import { calcDelivery } from '@/lib/delivery'
import { generateShareToken } from '@/lib/share-token'
import { geocodeAddress, reverseGeocode } from '@/lib/geocode'
import { getDeliverQueue } from '@/lib/queue'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await request.formData()
  const recipientEmail = formData.get('recipientEmail') as string
  const recipientName = formData.get('recipientName') as string
  const recipientAddress = formData.get('recipientAddress') as string
  const message = formData.get('message') as string
  const senderLat = parseFloat(formData.get('senderLat') as string)
  const senderLng = parseFloat(formData.get('senderLng') as string)
  const photoFile = formData.get('photo') as File

  // Upload photo
  const photoExt = photoFile.name.split('.').pop()
  const photoPath = `${user.id}/${Date.now()}.${photoExt}`
  const { error: uploadError } = await supabase.storage
    .from('postcard-photos')
    .upload(photoPath, photoFile)
  if (uploadError) return NextResponse.json({ error: 'Photo upload failed' }, { status: 500 })

  const { data: { publicUrl: photoUrl } } = supabase.storage
    .from('postcard-photos')
    .getPublicUrl(photoPath)

  // Geocode recipient address
  const recipientGeo = await geocodeAddress(recipientAddress)
  if (!recipientGeo) return NextResponse.json({ error: 'Address not found' }, { status: 422 })

  // Reverse geocode sender
  const senderGeo = await reverseGeocode(senderLat, senderLng)

  // Calculate delivery
  const distanceKm = haversine(senderLat, senderLng, recipientGeo.lat, recipientGeo.lng)
  const { days: deliveryDays, deliverAt } = calcDelivery(distanceKm)
  const stampType = countryToStampType(senderGeo.country)
  const shareToken = generateShareToken()

  // Insert postcard
  const { data: postcard, error: insertError } = await supabase
    .from('postcards')
    .insert({
      sender_id: user.id,
      recipient_email: recipientEmail,
      recipient_name: recipientName,
      recipient_address: recipientAddress,
      recipient_lat: recipientGeo.lat,
      recipient_lng: recipientGeo.lng,
      recipient_city: recipientGeo.city,
      recipient_country: recipientGeo.country,
      photo_url: photoUrl,
      message,
      stamp_type: stampType,
      sender_lat: senderLat,
      sender_lng: senderLng,
      sender_city: senderGeo.city,
      sender_country: senderGeo.country,
      distance_km: distanceKm,
      delivery_days: deliveryDays,
      deliver_at: deliverAt.toISOString(),
      share_token: shareToken,
      status: 'in_transit',
    })
    .select()
    .single()

  if (insertError) return NextResponse.json({ error: 'Failed to create postcard' }, { status: 500 })

  // Enqueue delayed delivery job
  try {
    const queue = getDeliverQueue()
    const delayMs = deliverAt.getTime() - Date.now()
    const job = await queue.add('deliver-postcard', { postcardId: postcard.id }, { delay: delayMs })
    await supabase.from('postcards').update({ queue_job_id: job.id }).eq('id', postcard.id)
  } catch {
    // Queue unavailable — postcard still created, delivery will need manual retry
  }

  return NextResponse.json(postcard, { status: 201 })
}

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('postcards')
    .select('*')
    .eq('sender_id', user.id)
    .order('sent_at', { ascending: false })
    .limit(50)

  if (error) return NextResponse.json({ error: 'Failed to fetch postcards' }, { status: 500 })
  return NextResponse.json(data)
}
