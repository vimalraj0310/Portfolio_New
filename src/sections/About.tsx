import { Building2, Database, Layout, MessagesSquare, RadioTower, Rocket, Server } from 'lucide-react'
import { m } from 'motion/react'
import { fadeUp, revealViewport, staggerContainer } from '@/animations/variants'
import { Timeline } from '@/components/Timeline'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { timeline } from '@/data/experience'
import { profile } from '@/data/profile'
import { experienceLabel } from '@/utils/experience'

const highlights = [
  { icon: Layout, title: 'Frontend development', text: 'Responsive React.js interfaces, dashboards and data-heavy grids.' },
  { icon: Server, title: 'Backend API development', text: 'Layered REST APIs with Node.js and Express, secured with JWT and RBAC.' },
  { icon: Database, title: 'SQL database management', text: 'Stored procedures, triggers, views and query optimization on SQL Server.' },
  { icon: Building2, title: 'Enterprise applications', text: 'Asset tracking, ERP and manufacturing systems for business teams.' },
  { icon: RadioTower, title: 'RFID & IoT integration', text: 'Application, API and reporting layers on RFID and PLC data.' },
  { icon: MessagesSquare, title: 'Requirement analysis', text: 'Working with clients to turn business needs into clear workflows.' },
  { icon: Rocket, title: 'Deployment & maintenance', text: 'IIS / Windows Server deployments, debugging and ongoing enhancements.' },
]

const facts = [
  { value: experienceLabel, label: 'of professional experience' },
  { value: 'React · Node · SQL', label: 'core production stack' },
  { value: 'RFID & IIoT', label: 'enterprise domain focus' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          index="01"
          kicker="About me"
          id="about-title"
          title={
            <>
              Turning business requirements into <span className="text-gradient">reliable software</span>.
            </>
          }
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>
                I&rsquo;m a <strong className="font-semibold text-fg">{profile.role}</strong> based in {profile.location.short} with{' '}
                <strong className="font-semibold text-fg">{experienceLabel}</strong> of experience building production web applications with
                React.js, Node.js, Express.js and Microsoft SQL Server.
              </p>
              <p>
                At RSPM Infotech I work across the whole stack — gathering requirements with clients, designing databases, building secure REST
                APIs and shipping responsive dashboards. Much of my work sits in the RFID and Industrial IoT space, where I build the application,
                API, database and reporting layers on top of RFID and PLC data delivered by the hardware integration team.
              </p>
              <p>
                I&rsquo;m now expanding into TypeScript and 3D experiences on the web with Three.js — this portfolio is part of that journey.
              </p>
            </Reveal>

            <m.dl
              className="mt-10 grid gap-3 sm:grid-cols-3"
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
            >
              {facts.map((fact) => (
                <m.div key={fact.label} variants={fadeUp} className="card-surface flex flex-col rounded-2xl p-5">
                  <dt className="order-2 mt-1 text-xs text-muted">{fact.label}</dt>
                  <dd className="order-1 font-display text-xl font-semibold text-fg">{fact.value}</dd>
                </m.div>
              ))}
            </m.dl>

            <m.ul
              className="mt-10 grid gap-3 sm:grid-cols-2"
              variants={staggerContainer(0.06)}
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
            >
              {highlights.map(({ icon: Icon, title, text }) => (
                <m.li
                  key={title}
                  variants={fadeUp}
                  className="group flex gap-4 rounded-2xl border border-transparent p-4 transition-colors duration-300 hover:border-line hover:bg-white/[0.02]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary-soft transition-colors duration-300 group-hover:border-secondary/50 group-hover:text-secondary">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-medium text-fg">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{text}</span>
                  </span>
                </m.li>
              ))}
            </m.ul>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h3 className="font-mono text-xs uppercase tracking-[0.28em] text-muted">Experience timeline</h3>
              <div className="mt-8">
                <Timeline items={timeline} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
