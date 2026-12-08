import { Award, GraduationCap, Languages } from 'lucide-react'
import { m } from 'motion/react'
import { fadeUp, revealViewport, staggerContainer } from '@/animations/variants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { education, training } from '@/data/education'
import { profile } from '@/data/profile'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          index="06"
          kicker="Education"
          id="education-title"
          title={
            <>
              Academic <span className="text-gradient">foundation</span>.
            </>
          }
        />

        <m.div
          className="mt-14 grid gap-4 lg:grid-cols-3"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {education.map((entry) => (
            <m.article key={entry.degree} variants={fadeUp} className="card-surface relative overflow-hidden rounded-3xl p-7 sm:p-8 lg:col-span-2">
              <div aria-hidden="true" className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2),transparent_65%)]" />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-primary/40 bg-primary/10 text-primary-soft">
                    <GraduationCap size={26} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-secondary">Degree</p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug text-fg sm:text-2xl">{entry.degree}</h3>
                    <p className="mt-1 text-primary-soft">{entry.institution}</p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-row gap-2 sm:flex-col sm:items-end">
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-fg/80">{entry.period}</span>
                  <span className="rounded-full border border-secondary/30 bg-secondary/[0.08] px-3 py-1 font-mono text-xs text-secondary-soft">
                    {entry.detail}
                  </span>
                </div>
              </div>
            </m.article>
          ))}

          <m.article variants={fadeUp} className="card-surface rounded-3xl p-7 sm:p-8 lg:row-span-2">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-secondary/30 bg-secondary/[0.08] text-secondary">
              <Languages size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-lg font-semibold text-fg">Languages</h3>
            <ul className="mt-4 space-y-3">
              {profile.languages.map((language) => (
                <li key={language.name} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-b-0">
                  <span className="text-fg">{language.name}</span>
                  <span className="text-sm text-muted">{language.level}</span>
                </li>
              ))}
            </ul>
          </m.article>

          {training.map((entry) => (
            <m.article key={entry.title} variants={fadeUp} className="card-surface rounded-3xl p-7 sm:p-8 lg:col-span-2">
              <div className="flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-primary-soft">
                  <Award size={22} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-secondary">Certification &amp; training</p>
                  <h3 className="mt-2 text-lg font-semibold text-fg">{entry.title}</h3>
                  <p className="mt-1 text-primary-soft">
                    {entry.institution} · {entry.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{entry.description}</p>
                </div>
              </div>
            </m.article>
          ))}
        </m.div>
      </div>
    </section>
  )
}
