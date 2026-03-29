interface PostcardFrontProps {
  photoUrl: string
  senderCity?: string | null
  senderCountry?: string | null
}

export function PostcardFront({ photoUrl, senderCity, senderCountry }: PostcardFrontProps) {
  const location = [senderCity, senderCountry].filter(Boolean).join(', ')

  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg bg-gray-200">
      <img
        src={photoUrl}
        alt="Postcard photo"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-2 border-2 border-white/30 rounded pointer-events-none" />
      {location && (
        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded tracking-widest uppercase">
          {location}
        </div>
      )}
    </div>
  )
}
