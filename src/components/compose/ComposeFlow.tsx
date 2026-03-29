'use client'

import { useState, useEffect } from 'react'
import { PhotoUpload } from './PhotoUpload'
import { MessageForm } from './MessageForm'
import { AddressForm } from './AddressForm'
import { SendAnimation } from './SendAnimation'
import { PostcardFlip } from '@/components/postcard/PostcardFlip'
import { LocationPrompt } from '@/components/ui/LocationPrompt'
import type { StampType } from '@/types'
import { countryToStampType } from '@/lib/stamps'

type Step = 'photo' | 'message' | 'address' | 'sending' | 'sent'

export function ComposeFlow() {
  const [step, setStep] = useState<Step>('photo')
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [address, setAddress] = useState({ recipientName: '', recipientEmail: '', recipientAddress: '' })
  const [recipientGeo, setRecipientGeo] = useState<{ lat: number; lng: number } | null>(null)
  const [senderCoords, setSenderCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [senderCountry, setSenderCountry] = useState<string | null>(null)
  const [locationDenied, setLocationDenied] = useState(false)
  const [stampType, setStampType] = useState<StampType>('world')
  const [deliveryDays, setDeliveryDays] = useState(3)
  const [sendError, setSendError] = useState<string | null>(null)

  // Request GPS on mount
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords
        setSenderCoords({ lat, lng })
        const res = await fetch('/api/geocode', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lat, lng }),
        })
        if (res.ok) {
          const data = await res.json()
          setSenderCountry(data.country)
          setStampType(countryToStampType(data.country))
        }
      },
      () => setLocationDenied(true),
      { timeout: 8000 }
    )
  }, [])

  async function handleSend() {
    if (!photoFile || !senderCoords || !recipientGeo) return
    setStep('sending')
    setSendError(null)

    const fd = new FormData()
    fd.append('photo', photoFile)
    fd.append('message', message)
    fd.append('recipientEmail', address.recipientEmail)
    fd.append('recipientName', address.recipientName)
    fd.append('recipientAddress', address.recipientAddress)
    fd.append('senderLat', String(senderCoords.lat))
    fd.append('senderLng', String(senderCoords.lng))

    const res = await fetch('/api/postcards', { method: 'POST', body: fd })
    const data = await res.json()
    if (res.ok) {
      setDeliveryDays(data.delivery_days)
      setStep('sent')
    } else {
      setSendError(data.error ?? 'Something went wrong. Please try again.')
      setStep('address')
    }
  }

  if (step === 'sent') {
    return <SendAnimation deliveryDays={deliveryDays} recipientName={address.recipientName} />
  }

  if (step === 'sending') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-amber-700 animate-pulse">Sending your postcard...</p>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto p-4 space-y-6">
      {locationDenied && !senderCoords && (
        <LocationPrompt
          onLocation={loc => {
            setSenderCoords({ lat: loc.lat, lng: loc.lng })
            setSenderCountry(loc.country)
            setStampType(countryToStampType(loc.country))
            setLocationDenied(false)
          }}
        />
      )}

      {step === 'photo' && (
        <div>
          <h2 className="text-lg font-semibold text-amber-900 mb-3">Upload your photo</h2>
          <PhotoUpload
            onPhoto={(file, preview) => {
              setPhotoFile(file)
              setPhotoPreview(preview)
              setStep('message')
            }}
          />
        </div>
      )}

      {step === 'message' && photoPreview && (
        <div className="space-y-4">
          {/* Postcard back preview + message editor */}
          <PostcardFlip
            photoUrl={photoPreview}
            senderCountry={senderCountry}
            message={message}
            recipientName="Recipient"
            recipientAddress="—"
            stampType={stampType}
            defaultFace="back"
            interactive={false}
          />
          <MessageForm value={message} onChange={setMessage} />
          <div className="flex gap-3">
            <button
              onClick={() => setStep('photo')}
              className="flex-1 py-2 border border-amber-300 text-amber-700 rounded-lg text-sm hover:bg-amber-50"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep('address')}
              disabled={message.trim().length === 0}
              className="flex-1 py-2 bg-amber-800 text-white rounded-lg text-sm hover:bg-amber-700 disabled:opacity-50"
            >
              Next: add address →
            </button>
          </div>
        </div>
      )}

      {step === 'address' && photoPreview && (
        <div className="space-y-4">
          {/* Postcard front preview */}
          <PostcardFlip
            photoUrl={photoPreview}
            senderCountry={senderCountry}
            message={message}
            recipientName={address.recipientName || 'Recipient'}
            recipientAddress={address.recipientAddress || '—'}
            stampType={stampType}
            defaultFace="front"
            interactive={false}
          />
          <h2 className="text-lg font-semibold text-amber-900">Who&apos;s it going to?</h2>
          <AddressForm
            values={address}
            onChange={setAddress}
            onValidate={(lat, lng) => setRecipientGeo({ lat, lng })}
          />
          {sendError && <p className="text-red-600 text-sm mt-2">{sendError}</p>}
          <button
            onClick={handleSend}
            disabled={!recipientGeo || !address.recipientName || !address.recipientEmail || !senderCoords}
            className="w-full py-3 bg-amber-800 text-white rounded-full font-medium text-sm hover:bg-amber-700 disabled:opacity-50"
          >
            Send postcard 📮
          </button>
        </div>
      )}
    </div>
  )
}
