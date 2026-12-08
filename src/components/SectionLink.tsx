import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { useSectionNavigation } from '@/hooks/useSectionNavigation'

interface SectionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  /** Section id on the home page, or "top". */
  to: string
  children: ReactNode
}

/**
 * Anchor to a home-page section. Renders a real href ("/#about") so it
 * works without JavaScript and with modifier-clicks; plain clicks are
 * upgraded to smooth scrolling / client-side navigation.
 */
export function SectionLink({ to, onClick, children, ...rest }: SectionLinkProps) {
  const goToSection = useSectionNavigation()
  const href = to === 'top' ? '/' : `/#${to}`

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    goToSection(to)
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
