'use client'

import { useState, useCallback } from 'react'

interface PhotoUploadProps {
  onPhoto: (file: File, previewUrl: string) => void
}

export function PhotoUpload({ onPhoto }: PhotoUploadProps) {
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    onPhoto(file, url)
  }, [onPhoto])

  return (
    <label
      className={`flex flex-col items-center justify-center w-full aspect-[3/2] rounded-xl border-2 border-dashed cursor-pointer transition-colors ${
        dragging ? 'border-amber-500 bg-amber-50' : 'border-amber-300 bg-white hover:bg-amber-50'
      }`}
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f) }}
    >
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
      />
      <div className="text-center p-6">
        <div className="text-4xl mb-3">📷</div>
        <p className="text-amber-800 font-medium">Drop a photo or click to upload</p>
        <p className="text-amber-500 text-sm mt-1">JPG, PNG, WebP — your trip photo</p>
      </div>
    </label>
  )
}
