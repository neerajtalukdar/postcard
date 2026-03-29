import { createServiceClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { PostcardCard } from '@/components/postcard/PostcardCard'
import Link from 'next/link'
import type { Postcard } from '@/types'

export default async function PublicSharePage({ params }: { params: { token: string } }) {
  const supabase = await createServiceClient()

  const { data: postcard } = await supabase
    .from('postcards')
    .select('*')
    .eq('share_token', params.token)
    .single()

  if (!postcard) notFound()

  const p = postcard as Postcard

  return (
    <main className="min-h-screen bg-amber-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <p className="text-amber-600 text-sm uppercase tracking-widest mb-1">A postcard for you</p>
          <h1 className="text-2xl font-bold text-amber-900">Dear {p.recipient_name}</h1>
          <p className="text-amber-500 text-sm mt-1">Tap the postcard to read the message</p>
        </div>

        <PostcardCard postcard={p} />

        <p className="text-center text-amber-400 text-xs">
          Sent from {[p.sender_city, p.sender_country].filter(Boolean).join(', ')} on{' '}
          {new Date(p.sent_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        <div className="text-center pt-2 border-t border-amber-200">
          <p className="text-amber-600 text-xs mb-3">Want to send your own postcards?</p>
          <Link
            href="/"
            className="inline-block bg-amber-800 text-white px-5 py-2 rounded-full text-sm hover:bg-amber-700"
          >
            Try Postcard ✉️
          </Link>
        </div>
      </div>
    </main>
  )
}
