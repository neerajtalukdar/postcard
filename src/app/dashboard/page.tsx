import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { PostcardList } from '@/components/dashboard/PostcardList'
import { EmptyState } from '@/components/dashboard/EmptyState'
import Link from 'next/link'
import type { Postcard } from '@/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/')

  const { data: postcards } = await supabase
    .from('postcards')
    .select('*')
    .eq('sender_id', user.id)
    .order('sent_at', { ascending: false })
    .limit(50)

  return (
    <main className="min-h-screen bg-amber-50">
      <div className="max-w-lg mx-auto p-4">
        <div className="flex items-center justify-between mb-6 pt-6">
          <h1 className="text-2xl font-bold text-amber-900">Your postcards</h1>
          <Link href="/compose" className="bg-amber-800 text-white px-4 py-2 rounded-full text-sm hover:bg-amber-700">
            + Send
          </Link>
        </div>
        {!postcards?.length ? (
          <EmptyState />
        ) : (
          <PostcardList postcards={postcards as Postcard[]} />
        )}
      </div>
    </main>
  )
}
