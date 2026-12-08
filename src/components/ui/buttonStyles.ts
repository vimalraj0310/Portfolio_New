import { cn } from '@/utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-tight transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-out disabled:pointer-events-none disabled:opacity-60'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-linear-to-r from-primary-strong to-[#4f46e5] text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.7)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(139,92,246,0.85)] active:translate-y-0',
  secondary:
    'border border-line-strong bg-white/[0.03] text-fg hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 active:translate-y-0',
  accent:
    'border border-secondary/40 bg-secondary/[0.06] text-secondary-soft hover:-translate-y-0.5 hover:border-secondary/70 hover:bg-secondary/[0.12] hover:text-fg active:translate-y-0',
  ghost: 'text-muted hover:text-fg',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[0.95rem]',
}

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string): string {
  return cn(base, variants[variant], sizes[size], className)
}
