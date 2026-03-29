'use client'

import { useState } from 'react'

interface AddressFormValues {
  recipientName: string
  recipientEmail: string
  recipientAddress: string
}

interface AddressFormProps {
  values: AddressFormValues
  onChange: (values: AddressFormValues) => void
  onValidate: (lat: number, lng: number, city: string | null, country: string | null) => void
}

export function AddressForm({ values, onChange, onValidate }: AddressFormProps) {
  const [validating, setValidating] = useState(false)
  const [addressError, setAddressError] = useState<string | null>(null)
  const [validated, setValidated] = useState(false)

  async function validateAddress() {
    if (!values.recipientAddress) return
    setValidating(true)
    setAddressError(null)
    const res = await fetch('/api/geocode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address: values.recipientAddress }),
    })
    const data = await res.json()
    setValidating(false)
    if (!res.ok) {
      setAddressError("We couldn't find that address — please check it and try again.")
      setValidated(false)
      return
    }
    setValidated(true)
    onValidate(data.lat, data.lng, data.city, data.country)
  }

  const field = (label: string, key: keyof AddressFormValues, type = 'text') => (
    <div>
      <label className="block text-xs text-amber-600 uppercase tracking-wider mb-1">{label}</label>
      <input
        type={type}
        value={values[key]}
        onChange={e => { onChange({ ...values, [key]: e.target.value }); if (key === 'recipientAddress') setValidated(false) }}
        className="w-full border border-amber-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
        required
      />
    </div>
  )

  return (
    <div className="space-y-4">
      {field("Recipient's name", 'recipientName')}
      {field("Recipient's email", 'recipientEmail', 'email')}
      <div>
        <label className="block text-xs text-amber-600 uppercase tracking-wider mb-1">Full postal address</label>
        <textarea
          rows={3}
          value={values.recipientAddress}
          onChange={e => { onChange({ ...values, recipientAddress: e.target.value }); setValidated(false) }}
          placeholder="42 Maple Street, Brooklyn, NY 11201, USA"
          className="w-full border border-amber-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
          required
        />
        {addressError && <p className="text-red-500 text-xs mt-1">{addressError}</p>}
        {validated && <p className="text-green-600 text-xs mt-1">✓ Address found</p>}
      </div>
      <button
        type="button"
        onClick={validateAddress}
        disabled={validating || !values.recipientAddress}
        className="w-full py-2 rounded bg-amber-100 text-amber-800 text-sm font-medium hover:bg-amber-200 disabled:opacity-50"
      >
        {validating ? 'Checking...' : validated ? 'Address confirmed ✓' : 'Confirm address'}
      </button>
    </div>
  )
}
