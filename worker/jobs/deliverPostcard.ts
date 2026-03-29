import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'
import { render } from '@react-email/components'
import * as React from 'react'
import { PostcardEmail } from '../email/PostcardEmail'
import { STAMP_CONFIG } from '../lib/stamps'

const resend = new Resend(process.env.RESEND_API_KEY!)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function deliverPostcard(postcardId: string): Promise<void> {
  const { data: postcard, error } = await supabase
    .from('postcards')
    .select('*')
    .eq('id', postcardId)
    .single()

  if (error || !postcard) throw new Error(`Postcard ${postcardId} not found`)
  if (postcard.status === 'delivered') return // idempotent

  const { data: sender } = await supabase
    .from('users')
    .select('name')
    .eq('id', postcard.sender_id)
    .single()

  const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL}/p/${postcard.share_token}`
  const senderLocation = [postcard.sender_city, postcard.sender_country].filter(Boolean).join(', ')
  const sentDate = new Date(postcard.sent_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const stampEmoji = STAMP_CONFIG[postcard.stamp_type as keyof typeof STAMP_CONFIG].emoji

  const html = await render(
    React.createElement(PostcardEmail, {
      senderName: sender?.name ?? 'Someone',
      recipientName: postcard.recipient_name,
      message: postcard.message,
      photoUrl: postcard.photo_url,
      shareUrl,
      stampEmoji,
      senderLocation,
      sentDate,
    })
  )

  await resend.emails.send({
    from: process.env.RESEND_FROM!,
    to: postcard.recipient_email,
    subject: `A postcard from ${sender?.name ?? 'someone'} 📮`,
    html,
  })

  await supabase
    .from('postcards')
    .update({ status: 'delivered', delivered_at: new Date().toISOString() })
    .eq('id', postcardId)
}
