import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import { m } from 'motion/react'
import { lazy, Suspense, useRef, type ComponentType } from 'react'
import { fadeUp, revealViewport, staggerContainer } from '@/animations/variants'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { profile } from '@/data/profile'
import { useNearViewport } from '@/hooks/useNearViewport'

// The form (and react-hook-form) loads only when the visitor approaches this section.
const ContactForm = lazy(() => import('@/components/ContactForm').then((module) => ({ default: module.ContactForm })))

function FormSkeleton() {
  return (
    <div className="space-y-5" role="status" aria-label="Loading contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="h-[4.6rem] animate-pulse rounded-xl bg-white/[0.04]" />
        <div className="h-[4.6rem] animate-pulse rounded-xl bg-white/[0.04]" />
      </div>
      <div className="h-[4.6rem] animate-pulse rounded-xl bg-white/[0.04]" />
      <div className="h-48 animate-pulse rounded-xl bg-white/[0.04]" />
      <div className="h-12 w-44 animate-pulse rounded-full bg-white/[0.06]" />
    </div>
  )
}

interface ContactMethod {
  label: string
  value: string
  href?: string
  external?: boolean
  download?: string
  Icon: ComponentType<{ size?: number; className?: string }>
}

const methods: ContactMethod[] = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', value: profile.phone.display, href: profile.phone.href, Icon: Phone },
  ...(profile.social.linkedin
    ? [{ label: 'LinkedIn', value: 'Connect on LinkedIn', href: profile.social.linkedin, external: true, Icon: LinkedinIcon }]
    : []),
  ...(profile.social.github ? [{ label: 'GitHub', value: 'See my code on GitHub', href: profile.social.github, external: true, Icon: GithubIcon }] : []),
  { label: 'Location', value: profile.location.display, Icon: MapPin },
  { label: 'Resume', value: 'Download PDF', href: profile.resume.href, download: profile.resume.fileName, Icon: Download },
]

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const loadForm = useNearViewport(sectionRef)

  return (
    <section ref={sectionRef} id="contact" aria-labelledby="contact-title" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40rem] bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.14),transparent_65%)]" />
      <div className="container-page">
        <SectionHeading
          index="07"
          kicker="Contact"
          id="contact-title"
          title={
            <>
              Have a project in mind? Let&rsquo;s build something <span className="text-gradient">great</span> together.
            </>
          }
          description="Whether it's a freelance project, a full-time role or a collaboration, I'd love to hear about it."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <m.ul
            className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
            variants={staggerContainer(0.07)}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
          >
            {methods.map(({ label, value, href, external, download, Icon }) => {
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary-soft transition-colors duration-300 group-hover:text-secondary">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.68rem] uppercase tracking-wider text-muted">{label}</span>
                    <span className="mt-0.5 block truncate text-fg">{value}</span>
                  </span>
                  {href ? (
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary"
                    />
                  ) : null}
                </>
              )
              return (
                <m.li key={label} variants={fadeUp}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      {...(download ? { download } : {})}
                      className="card-surface group flex items-center gap-4 rounded-2xl p-4 transition-[border-color,background-color] duration-300 hover:border-primary/40 hover:bg-primary/[0.04]"
                    >
                      {content}
                      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                    </a>
                  ) : (
                    <div className="card-surface group flex items-center gap-4 rounded-2xl p-4">{content}</div>
                  )}
                </m.li>
              )
            })}
          </m.ul>

          <Reveal className="lg:col-span-7">
            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.14),transparent_65%)]" />
              <div className="relative">
                <h3 className="text-xl font-semibold text-fg">Send me a message</h3>
                <p className="mt-1 text-sm text-muted">Fields marked * are required.</p>
                <div className="mt-6">
                  {loadForm ? (
                    <Suspense fallback={<FormSkeleton />}>
                      <ContactForm />
                    </Suspense>
                  ) : (
                    <FormSkeleton />
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
