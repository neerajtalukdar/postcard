import { STAMP_CONFIG } from '@/lib/stamps'
import type { StampType } from '@/types'

interface StampProps {
  type: StampType
  size?: 'sm' | 'md' | 'lg'
}

const SIZE = {
  sm: { outer: 'w-10 h-12', emoji: 'text-xl', label: 'text-[7px]' },
  md: { outer: 'w-14 h-16', emoji: 'text-2xl', label: 'text-[8px]' },
  lg: { outer: 'w-20 h-24', emoji: 'text-4xl', label: 'text-[10px]' },
}

export function Stamp({ type, size = 'md' }: StampProps) {
  const config = STAMP_CONFIG[type]
  const s = SIZE[size]

  return (
    <div
      className={`relative ${s.outer} flex flex-col items-center justify-center rounded-sm border-2 bg-gradient-to-br ${config.bg} ${config.border} ${config.text} overflow-hidden`}
    >
      {['top', 'bottom', 'left', 'right'].map((side) => (
        <div
          key={side}
          className={`absolute w-2 h-2 rounded-full bg-amber-50 ${
            side === 'top' ? 'top-[-5px] left-1/2 -translate-x-1/2' :
            side === 'bottom' ? 'bottom-[-5px] left-1/2 -translate-x-1/2' :
            side === 'left' ? 'left-[-5px] top-1/2 -translate-y-1/2' :
            'right-[-5px] top-1/2 -translate-y-1/2'
          }`}
        />
      ))}
      <span className={s.emoji}>{config.emoji}</span>
      <span className={`${s.label} font-bold tracking-widest mt-0.5`}>{config.label}</span>
    </div>
  )
}
