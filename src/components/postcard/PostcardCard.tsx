import { PostcardFlip } from './PostcardFlip'
import type { Postcard } from '@/types'

interface PostcardCardProps {
  postcard: Postcard
}

export function PostcardCard({ postcard }: PostcardCardProps) {
  return (
    <PostcardFlip
      photoUrl={postcard.photo_url}
      senderCity={postcard.sender_city}
      senderCountry={postcard.sender_country}
      message={postcard.message}
      recipientName={postcard.recipient_name}
      recipientAddress={postcard.recipient_address}
      stampType={postcard.stamp_type}
      sentAt={postcard.sent_at}
    />
  )
}
