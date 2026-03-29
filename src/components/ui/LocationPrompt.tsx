'use client'

import { useState } from 'react'

interface LocationResult {
  lat: number
  lng: number
  city: string | null
  country: string | null
}

interface LocationPromptProps {
  onLocation: (result: LocationResult) => void
}

export function LocationPrompt({ onLocation }: LocationPromptProps) {
  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleManualSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await fetch('/api/geocode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address: city }),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) {
      setError("Couldn't find that city. Try being more specific.")
      return
    }
    onLocation(data)
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
      <p className="text-sm text-amber-800 mb-3">
        Location access was denied. Enter your city so we can stamp your postcard correctly.
      </p>
      <form onSubmit={handleManualSubmit} className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={e => setCity(e.target.value)}
          placeholder="e.g. Mumbai, India"
          className="flex-1 rounded border border-amber-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-amber-800 text-white px-4 py-1.5 rounded text-sm hover:bg-amber-700 disabled:opacity-50"
        >
          {loading ? '...' : 'Confirm'}
        </button>
      </form>
      {error && <p className="text-red-600 text-xs mt-2">{error}</p>}
    </div>
  )
}
