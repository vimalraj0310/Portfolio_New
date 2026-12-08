import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface ChipProps {
  children: ReactNode
  tone?: 'neutral' | 'primary' | 'secondary'
  className?: string
}

const tones = {
  neutral: 'border-line bg-white/[0.03] text-muted',
  primary: 'border-primary/30 bg-primary/10 text-primary-soft',
  secondary: 'border-secondary/30 bg-secondary/[0.08] text-secondary-soft',
} as const

export function Chip({ children, tone = 'neutral', className }: ChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.72rem] leading-5 tracking-tight',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
