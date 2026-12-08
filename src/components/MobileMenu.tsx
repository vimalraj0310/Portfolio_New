import { Download, Mail, Phone, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef } from 'react'
import { easeOutExpo } from '@/animations/variants'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { LogoMark } from '@/components/ui/Logo'
import { sections } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useSmoothScroll } from '@/hooks/smoothScroll'
import { useSectionNavigation } from '@/hooks/useSectionNavigation'
import { cn } from '@/utils/cn'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  activeSection: string | null
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function MobileMenu({ open, onClose, activeSection }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const { setLocked } = useSmoothScroll()
  const goToSection = useSectionNavigation()

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setLocked(true)
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      setLocked(false)
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [open, onClose, setLocked])

  const navigateTo = (sectionId: string) => {
    onClose()
    // Let the scroll lock release before scrolling.
    window.setTimeout(() => goToSection(sectionId), 30)
  }

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          key="mobile-menu"
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[60] flex flex-col bg-night/95 backdrop-blur-xl lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: easeOutExpo }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.25),transparent_65%)]" />
            <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.16),transparent_65%)]" />
          </div>

          <div className="container-page relative flex items-center justify-between py-5">
            <span className="flex items-center gap-3">
              <LogoMark />
              <span className="font-display text-lg font-semibold">{profile.name}</span>
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white/[0.04] text-fg transition-colors hover:border-primary/60"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-page relative flex-1 overflow-y-auto py-6">
            <m.ul
              className="space-y-1"
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
            >
              {sections.map((section, index) => (
                <m.li
                  key={section.id}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: easeOutExpo } },
                  }}
                >
                  <a
                    href={`/#${section.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigateTo(section.id)
                    }}
                    aria-current={activeSection === section.id ? 'true' : undefined}
                    className={cn(
                      'flex items-baseline gap-4 rounded-2xl px-3 py-3 font-display text-3xl font-semibold tracking-tight transition-colors sm:text-4xl',
                      activeSection === section.id ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    <span className="font-mono text-xs font-normal text-secondary">{String(index + 1).padStart(2, '0')}</span>
                    {section.label}
                  </a>
                </m.li>
              ))}
            </m.ul>
          </nav>

          <div className="container-page relative space-y-5 border-t border-line py-6">
            <a href={profile.resume.href} download={profile.resume.fileName} className={buttonClasses('primary', 'lg', 'w-full')}>
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-fg">
                <Mail size={16} aria-hidden="true" />
                Email
              </a>
              <a href={profile.phone.href} className="inline-flex items-center gap-2 hover:text-fg">
                <Phone size={16} aria-hidden="true" />
                Call
              </a>
              {profile.social.linkedin ? (
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
                  <LinkedinIcon size={16} />
                  LinkedIn
                </a>
              ) : null}
              {profile.social.github ? (
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
                  <GithubIcon size={16} />
                  GitHub
                </a>
              ) : null}
            </div>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
