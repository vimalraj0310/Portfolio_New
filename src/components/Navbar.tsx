import { Download, Menu } from 'lucide-react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import { useCallback, useState } from 'react'
import { useLocation } from 'react-router'
import { MobileMenu } from '@/components/MobileMenu'
import { SectionLink } from '@/components/SectionLink'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { LogoMark } from '@/components/ui/Logo'
import { sectionIds, sections } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/utils/cn'

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const activeSection = useActiveSection(sectionIds, isHome)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 24
    setScrolled((previous) => (previous === next ? previous : next))
  })

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-[padding] duration-500', scrolled ? 'py-3' : 'py-5')}>
      <nav aria-label="Primary" className="container-page">
        <div
          className={cn(
            'flex items-center justify-between gap-4 rounded-2xl border px-3 py-2 transition-[background-color,border-color,box-shadow] duration-500',
            scrolled ? 'glass shadow-[0_12px_40px_-18px_rgba(0,0,0,0.8)]' : 'border-transparent',
          )}
        >
          <SectionLink to="top" className="flex items-center gap-3 rounded-xl" aria-label={`${profile.name} — back to top`}>
            <LogoMark />
            <span className="font-display text-lg font-semibold tracking-tight">{profile.name}</span>
          </SectionLink>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {sections.map((section) => {
              const active = activeSection === section.id
              return (
                <li key={section.id}>
                  <SectionLink
                    to={section.id}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-300',
                      active ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {section.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-3.5 -bottom-px h-px origin-left bg-linear-to-r from-primary to-secondary transition-transform duration-500',
                        active ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </SectionLink>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume.href}
              download={profile.resume.fileName}
              className={buttonClasses('secondary', 'sm', 'max-sm:hidden')}
            >
              <Download size={15} aria-hidden="true" />
              Resume
            </a>
            <SectionLink to="contact" className={buttonClasses('primary', 'sm', 'max-xl:hidden')}>
              Hire Me
            </SectionLink>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.04] text-fg transition-colors hover:border-primary/60 lg:hidden"
            >
              <Menu size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onClose={closeMenu} activeSection={activeSection} />
    </header>
  )
}
