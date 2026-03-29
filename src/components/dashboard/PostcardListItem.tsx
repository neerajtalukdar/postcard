import Link from 'next/link'
import type { Postcard } from '@/types'
import { Stamp } from '@/components/postcard/Stamp'

interface PostcardListItemProps {
  postcard: Postcard
}

export function PostcardListItem({ postcard }: PostcardListItemProps) {
  const isDelivered = postcard.status === 'delivered'
  const deliverDate = new Date(postcard.deliver_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <Link
      href={`/postcards/${postcard.id}`}
      className="flex gap-4 p-4 bg-white rounded-xl border border-amber-100 hover:border-amber-300 transition-colors"
    >
      {/* Thumbnail */}
      <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-amber-100">
        <img src={postcard.photo_url} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium text-amber-900 text-sm truncate">To: {postcard.recipient_name}</p>
            <p className="text-amber-500 text-xs mt-0.5 truncate">{postcard.recipient_city}, {postcard.recipient_country}</p>
          </div>
          <Stamp type={postcard.stamp_type} size="sm" />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${
            isDelivered ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
          }`}>
            {isDelivered ? '✓ Delivered' : `✈ Arriving ${deliverDate}`}
          </span>
          {!isDelivered && postcard.current_region && (
            <span className="text-xs text-amber-400">· {postcard.current_region}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
