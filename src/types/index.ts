export type StampType = 'india' | 'usa' | 'world'
export type PostcardStatus = 'in_transit' | 'delivered'

export interface User {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
  created_at: string
}

export interface Postcard {
  id: string
  sender_id: string
  recipient_email: string
  recipient_name: string
  recipient_address: string
  recipient_lat: number | null
  recipient_lng: number | null
  recipient_city: string | null
  recipient_country: string | null
  photo_url: string
  message: string
  stamp_type: StampType
  sender_lat: number
  sender_lng: number
  sender_city: string | null
  sender_country: string | null
  distance_km: number
  delivery_days: number
  sent_at: string
  deliver_at: string
  delivered_at: string | null
  status: PostcardStatus
  queue_job_id: string | null
  share_token: string
  current_region: string | null
}

export interface CreatePostcardPayload {
  recipientEmail: string
  recipientName: string
  recipientAddress: string
  photoFile: File
  message: string
  senderLat: number
  senderLng: number
}
