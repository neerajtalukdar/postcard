import { PostcardFlip } from './PostcardFlip'
import { PostcardFront } from './PostcardFront'
import { PostcardBack } from './PostcardBack'
import type { Postcard } from '@/types'

interface PostcardCardProps {
  postcard: Postcard
}

export function PostcardCard({ postcard }: PostcardCardProps) {
  return (
    <PostcardFlip
      front={
        <PostcardFront
          photoUrl={postcard.photo_url}
          senderCity={postcard.sender_city}
          senderCountry={postcard.sender_country}
        />
      }
      back={
        <PostcardBack
          message={postcard.message}
          recipientName={postcard.recipient_name}
          recipientAddress={postcard.recipient_address}
          stampType={postcard.stamp_type}
          sentAt={postcard.sent_at}
        />
      }
    />
  )
}
