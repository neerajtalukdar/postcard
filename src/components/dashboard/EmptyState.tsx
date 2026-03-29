import Link from 'next/link'

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="text-7xl">📮</div>
      <h2 className="text-xl font-semibold text-amber-900">No postcards yet</h2>
      <p className="text-amber-600 text-sm max-w-xs">
        Send your first postcard from wherever you are. It&apos;ll make someone&apos;s day.
      </p>
      <Link
        href="/compose"
        className="bg-amber-800 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-amber-700"
      >
        Send a postcard
      </Link>
    </div>
  )
}
