'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface SendAnimationProps {
  deliveryDays: number
  recipientName: string
}

export function SendAnimation({ deliveryDays, recipientName }: SendAnimationProps) {
  const [phase, setPhase] = useState<'sliding' | 'dropped' | 'confirmed'>('sliding')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('dropped'), 800)
    const t2 = setTimeout(() => setPhase('confirmed'), 1800)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const arrivalDate = new Date(Date.now() + deliveryDays * 24 * 60 * 60 * 1000)
    .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-6">
      {/* Postbox */}
      <div className="relative text-8xl select-none">
        <span>📮</span>
        {/* Postcard sliding in */}
        <div
          className="absolute top-2 left-1/2 -translate-x-1/2 text-3xl transition-all duration-700"
          style={{
            transform: phase === 'sliding'
              ? 'translate(-50%, -60px)'
              : 'translate(-50%, 0px)',
            opacity: phase === 'confirmed' ? 0 : 1,
          }}
        >
          ✉️
        </div>
      </div>

      {phase === 'confirmed' && (
        <div className="text-center space-y-2">
          <p className="text-xl font-semibold text-amber-900">Postcard sent!</p>
          <p className="text-amber-700 text-sm">
            {recipientName} will receive it on <strong>{arrivalDate}</strong>
          </p>
          <p className="text-amber-500 text-xs">({deliveryDays} day{deliveryDays !== 1 ? 's' : ''} journey)</p>
          <div className="flex gap-3 justify-center mt-4">
            <Link href="/dashboard" className="bg-amber-800 text-white px-5 py-2 rounded-full text-sm hover:bg-amber-700">
              Track journey
            </Link>
            <Link href="/compose" className="border border-amber-800 text-amber-800 px-5 py-2 rounded-full text-sm hover:bg-amber-50">
              Send another
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
