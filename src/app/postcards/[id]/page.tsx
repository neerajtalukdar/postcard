import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { JourneyMap } from '@/components/journey/JourneyMap'
import { JourneyStatus } from '@/components/journey/JourneyStatus'
import { PostcardCard } from '@/components/postcard/PostcardCard'
import type { Postcard } from '@/types'

export default async function PostcardDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/')

  const { data: postcard } = await supabase
    .from('postcards')
    .select('*')
    .eq('id', params.id)
    .eq('sender_id', user.id)
    .single()

  if (!postcard) notFound()

  const p = postcard as Postcard

  return (
    <main className="min-h-screen bg-amber-50">
      <div className="max-w-lg mx-auto p-4 pt-8 space-y-6">
        <h1 className="text-xl font-bold text-amber-900">
          To {p.recipient_name}
        </h1>

        {/* Journey map */}
        {p.recipient_lat && p.recipient_lng ? (
          <div className="rounded-xl overflow-hidden shadow-lg">
            <JourneyMap postcard={p} />
            <JourneyStatus postcard={p} />
          </div>
        ) : (
          <p className="text-sm text-amber-500">Journey map unavailable</p>
        )}

        {/* Postcard preview */}
        <div>
          <p className="text-xs text-amber-500 uppercase tracking-wider mb-2">Your postcard</p>
          <PostcardCard postcard={p} />
        </div>
      </div>
    </main>
  )
}
