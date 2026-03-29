import type { Postcard } from '@/types'

interface JourneyStatusProps {
  postcard: Postcard
}

export function JourneyStatus({ postcard }: JourneyStatusProps) {
  const sentAt = new Date(postcard.sent_at)
  const deliverAt = new Date(postcard.deliver_at)
  const now = new Date()
  const fraction = Math.min(1, Math.max(0,
    (now.getTime() - sentAt.getTime()) / (deliverAt.getTime() - sentAt.getTime())
  ))
  const daysElapsed = Math.ceil((now.getTime() - sentAt.getTime()) / 86400000)
  const daysLeft = Math.max(0, Math.ceil((deliverAt.getTime() - now.getTime()) / 86400000))

  const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <div className="bg-slate-900 rounded-b-xl p-4 space-y-3">
      <div className="flex justify-between text-xs text-slate-400">
        <span>Day {daysElapsed} of {postcard.delivery_days}</span>
        <span>{postcard.distance_km.toFixed(0)} km</span>
      </div>

      <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all"
          style={{ width: `${fraction * 100}%` }}
        />
      </div>

      <div className="flex justify-between text-xs">
        <div>
          <p className="text-slate-500">Sent</p>
          <p className="text-white font-medium">{fmt(sentAt)}</p>
          <p className="text-amber-400 text-[10px]">{postcard.sender_city}</p>
        </div>
        {postcard.current_region && (
          <div className="text-center">
            <p className="text-slate-500">Now</p>
            <p className="text-amber-400 font-medium text-[11px]">✈ {postcard.current_region}</p>
          </div>
        )}
        <div className="text-right">
          <p className="text-slate-500">Arrives</p>
          <p className="text-cyan-400 font-medium">{fmt(deliverAt)}</p>
          <p className="text-slate-400 text-[10px]">{daysLeft}d away</p>
        </div>
      </div>
    </div>
  )
}
