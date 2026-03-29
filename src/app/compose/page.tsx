import { ComposeFlow } from '@/components/compose/ComposeFlow'

export default function ComposePage() {
  return (
    <main className="min-h-screen bg-amber-50 py-8">
      <h1 className="text-center text-2xl font-bold text-amber-900 mb-6">Send a Postcard</h1>
      <ComposeFlow />
    </main>
  )
}
