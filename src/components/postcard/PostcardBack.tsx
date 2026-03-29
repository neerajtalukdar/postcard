import { Stamp } from './Stamp'
import type { StampType } from '@/types'

interface PostcardBackProps {
  message: string
  recipientName: string
  recipientAddress: string
  stampType: StampType
  sentAt?: string
}

export function PostcardBack({ message, recipientName, recipientAddress, stampType, sentAt }: PostcardBackProps) {
  const sentDate = sentAt ? new Date(sentAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : ''

  return (
    <div className="w-full h-full bg-amber-50 rounded-lg flex flex-col overflow-hidden">
      <div className="bg-amber-100 border-b border-amber-200 px-3 py-1.5 flex justify-between items-center">
        <span className="text-xs text-amber-700 italic tracking-widest">Post Card</span>
        <span className="text-amber-400 text-xs">✦</span>
      </div>

      <div className="flex flex-1 min-h-0">
        <div className="flex-1 p-3 border-r border-dashed border-amber-300 flex flex-col gap-2">
          <p className="text-[10px] text-amber-500 uppercase tracking-wider">Message</p>
          <p className="text-sm text-amber-900 font-serif italic leading-relaxed flex-1 whitespace-pre-wrap">
            {message}
          </p>
          <div className="space-y-1.5 mt-auto">
            {[0, 1, 2].map(i => <div key={i} className="h-px bg-amber-200" />)}
          </div>
        </div>

        <div className="w-44 p-3 flex flex-col justify-between">
          <div className="flex justify-end">
            <Stamp type={stampType} size="md" />
          </div>

          {sentDate && (
            <div className="self-center w-10 h-10 rounded-full border-2 border-amber-300/50 flex flex-col items-center justify-center -mt-2">
              <span className="text-[6px] text-amber-400 leading-tight text-center font-mono">{sentDate}</span>
            </div>
          )}

          <div>
            <p className="text-[8px] text-amber-400 uppercase tracking-wider mb-1">To</p>
            <div className="h-px bg-amber-300 mb-2" />
            <p className="text-xs text-amber-900 font-serif leading-relaxed">
              {recipientName}<br />
              {recipientAddress}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
