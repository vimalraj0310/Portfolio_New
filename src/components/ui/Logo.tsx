import { useId } from 'react'
import { cn } from '@/utils/cn'

interface LogoMarkProps {
  className?: string
}

/** "V" monogram used in the navbar, footer and favicon. */
export function LogoMark({ className }: LogoMarkProps) {
  const gradientId = `logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={cn('h-9 w-9', className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#00D4FF" />
        </linearGradient>
      </defs>
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="11" fill="#0D1221" stroke={`url(#${gradientId})`} strokeWidth="1.5" />
      <path d="M13 14l7 13 7-13" stroke={`url(#${gradientId})`} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
