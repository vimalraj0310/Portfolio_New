import { ArrowRight, Atom, Briefcase, Database, Download, Layers, LayoutDashboard, Rocket, UserRound, Webhook } from 'lucide-react'
import { m } from 'motion/react'
import { fadeUp, revealViewport, staggerContainer } from '@/animations/variants'
import { SectionLink } from '@/components/SectionLink'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { profile } from '@/data/profile'
import { services, type Service } from '@/data/services'

const ICONS: Record<Service['icon'], typeof Atom> = {
  briefcase: Briefcase,
  user: UserRound,
  atom: Atom,
  layers: Layers,
  webhook: Webhook,
  database: Database,
  dashboard: LayoutDashboard,
  rocket: Rocket,
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          index="05"
          kicker="Freelance services"
          id="services-title"
          title={
            <>
              How I can <span className="text-gradient">help</span> your business.
            </>
          }
          description="Available for freelance projects with clients in India and worldwide — from a business website to a complete web application."
        />

        <m.ul
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {services.map((service, index) => {
            const Icon = ICONS[service.icon]
            return (
              <m.li
                key={service.title}
                variants={fadeUp}
                className="card-surface group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_60px_-30px_rgba(139,92,246,0.6)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.16),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-primary/30 bg-linear-to-br from-primary/20 to-secondary/5 text-primary-soft transition-colors duration-300 group-hover:text-secondary">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span aria-hidden="true" className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug text-fg">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label={`${service.title} includes`}>
                  {service.deliverables.map((item) => (
                    <li key={item} className="rounded-full border border-line px-2.5 py-1 text-[0.68rem] text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </m.li>
            )
          })}
        </m.ul>

        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-linear-to-r from-primary/[0.14] via-night-2 to-secondary/[0.08] p-8 sm:p-10">
            <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 opacity-40" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-fg sm:text-3xl">Have a project in mind?</h3>
                <p className="mt-2 max-w-xl text-muted">
                  Tell me what you need — I&rsquo;ll help you plan it, build it and get it deployed.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <SectionLink to="contact" className={buttonClasses('primary', 'lg')}>
                  Hire Me
                  <ArrowRight size={18} aria-hidden="true" />
                </SectionLink>
                <a href={profile.resume.href} download={profile.resume.fileName} className={buttonClasses('secondary', 'lg')}>
                  <Download size={18} aria-hidden="true" />
                  Resume
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
