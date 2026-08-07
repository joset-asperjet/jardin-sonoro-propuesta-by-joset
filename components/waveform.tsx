'use client'

import { cn } from '@/lib/utils'

const HEIGHTS = [
  8, 14, 20, 28, 18, 10, 22, 30, 24, 16, 12, 26, 32, 20, 14, 8, 18, 28, 34, 22,
  12, 16, 26, 30, 18, 10, 24, 32, 20, 14, 8, 16, 22, 28, 18, 12, 20, 26, 16, 10,
]

export function Waveform({
  playing = false,
  bars = 40,
  className,
  barClassName,
}: {
  playing?: boolean
  bars?: number
  className?: string
  barClassName?: string
}) {
  return (
    <div className={cn('flex items-center gap-[3px]', className)} aria-hidden="true">
      {HEIGHTS.slice(0, bars).map((h, i) => (
        <span
          key={i}
          className={cn(
            'w-[3px] rounded-full bg-current',
            playing && 'wave-bar',
            barClassName,
          )}
          style={{
            height: `${h}px`,
            animationDelay: `${(i % 10) * 90}ms`,
          }}
        />
      ))}
    </div>
  )
}
