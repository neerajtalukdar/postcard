import { PostcardListItem } from './PostcardListItem'
import type { Postcard } from '@/types'

interface PostcardListProps {
  postcards: Postcard[]
}

export function PostcardList({ postcards }: PostcardListProps) {
  return (
    <div className="space-y-3">
      {postcards.map(p => <PostcardListItem key={p.id} postcard={p} />)}
    </div>
  )
}
