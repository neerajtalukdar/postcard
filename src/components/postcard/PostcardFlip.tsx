'use client'

import { useState } from 'react'
import { PostcardFront } from './PostcardFront'
import { PostcardBack } from './PostcardBack'
import type { StampType } from '@/types'

interface PostcardFlipProps {
  photoUrl: string
  senderCity?: string | null
  senderCountry?: string | null
  message: string
  recipientName: string
  recipientAddress: string
  stampType: StampType
  sentAt?: string
  defaultFace?: 'front' | 'back'
  interactive?: boolean
}

export function PostcardFlip({
  photoUrl,
  senderCity,
  senderCountry,
  message,
  recipientName,
  recipientAddress,
  stampType,
  sentAt,
  defaultFace = 'front',
  interactive = true,
}: PostcardFlipProps) {
  const [face, setFace] = useState<'front' | 'back'>(defaultFace)
  const isFlipped = face === 'back'

  return (
    <div
      className="relative w-full"
      style={{ perspective: '1200px' }}
    >
      {/* Aspect ratio box — postcard is 3:2 */}
      <div className="w-full" style={{ paddingBottom: '66.67%' }}>
        <div
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front face */}
          <div
            className="absolute inset-0"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            <PostcardFront
              photoUrl={photoUrl}
              senderCity={senderCity}
              senderCountry={senderCountry}
            />
          </div>

          {/* Back face */}
          <div
            className="absolute inset-0"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <PostcardBack
              message={message}
              recipientName={recipientName}
              recipientAddress={recipientAddress}
              stampType={stampType}
              sentAt={sentAt}
            />
          </div>
        </div>
      </div>

      {/* Flip button */}
      {interactive && (
        <button
          onClick={() => setFace(f => f === 'front' ? 'back' : 'front')}
          className="mt-3 text-sm text-amber-700 underline underline-offset-2 hover:text-amber-900 transition-colors"
        >
          {face === 'front' ? 'See the back →' : '← See the front'}
        </button>
      )}
    </div>
  )
}
