'use client'

const MAX_CHARS = 300

interface MessageFormProps {
  value: string
  onChange: (value: string) => void
}

export function MessageForm({ value, onChange }: MessageFormProps) {
  return (
    <div className="w-full h-full flex flex-col p-4 bg-amber-50 rounded-lg">
      <textarea
        className="flex-1 resize-none bg-transparent text-amber-900 font-serif italic text-sm leading-relaxed focus:outline-none placeholder:text-amber-300"
        placeholder="Write your message here..."
        maxLength={MAX_CHARS}
        value={value}
        onChange={e => onChange(e.target.value)}
        autoFocus
      />
      <p className={`text-xs text-right mt-2 ${value.length > MAX_CHARS * 0.9 ? 'text-red-500' : 'text-amber-400'}`}>
        {value.length} / {MAX_CHARS}
      </p>
    </div>
  )
}
