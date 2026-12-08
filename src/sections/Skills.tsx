import { m } from 'motion/react'
import { useState } from 'react'
import { fadeUp, revealViewport, staggerContainer } from '@/animations/variants'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { skillCategories, skillLevels, toolkit, type SkillLevel } from '@/data/skills'
import { cn } from '@/utils/cn'

type Filter = 'all' | SkillLevel

const FILTERS: Filter[] = ['all', 'core', 'familiar', 'learning']

const levelTile: Record<SkillLevel, string> = {
  core: 'border-primary/35 bg-linear-to-b from-primary/[0.14] to-primary/[0.03] hover:border-primary/70 hover:shadow-[0_12px_36px_-14px_rgba(139,92,246,0.7)]',
  familiar: 'border-secondary/30 bg-linear-to-b from-secondary/[0.10] to-secondary/[0.02] hover:border-secondary/60 hover:shadow-[0_12px_36px_-14px_rgba(0,212,255,0.5)]',
  learning: 'border-dashed border-line-strong bg-white/[0.015] hover:border-muted/60',
}

const levelDot: Record<SkillLevel, string> = {
  core: 'bg-primary',
  familiar: 'bg-secondary',
  learning: 'border border-muted bg-transparent',
}

const levelText: Record<SkillLevel, string> = {
  core: 'text-primary-soft',
  familiar: 'text-secondary-soft',
  learning: 'text-muted',
}

// Running "atomic number" across all categories for the periodic-table look.
const numbered = skillCategories.map((category, categoryIndex) => {
  const offset = skillCategories.slice(0, categoryIndex).reduce((sum, item) => sum + item.skills.length, 0)
  return { ...category, skills: category.skills.map((skill, index) => ({ ...skill, number: offset + index + 1 })) }
})

const layout: Record<string, string> = {
  frontend: 'lg:col-span-2',
  learning: 'md:col-span-2 lg:col-span-3',
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>('all')

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[40rem] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_65%)]" />
      <div className="container-page">
        <SectionHeading
          index="02"
          kicker="Technical skills"
          id="skills-title"
          title={
            <>
              The <span className="text-gradient">stack</span> I build with.
            </>
          }
          description="Core skills come from production work. Technologies I'm still learning are clearly marked — no inflated proficiency levels."
        />

        <Reveal className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter skills by level" className="inline-flex w-fit flex-wrap gap-1 rounded-full border border-line bg-white/[0.02] p-1">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm transition-colors duration-300',
                  filter === item ? 'bg-primary/20 text-fg shadow-[inset_0_0_0_1px_rgba(139,92,246,0.5)]' : 'text-muted hover:text-fg',
                )}
              >
                {item === 'all' ? 'All' : skillLevels[item].label}
              </button>
            ))}
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted" aria-label="Legend">
            {(Object.keys(skillLevels) as SkillLevel[]).map((level) => (
              <li key={level} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className={cn('h-2.5 w-2.5 rounded-full', levelDot[level])} />
                <span>
                  <span className="text-fg">{skillLevels[level].label}</span> — {skillLevels[level].description}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {numbered.map((category) => (
            <m.div
              key={category.id}
              className={cn('card-surface rounded-3xl p-5 sm:p-6', layout[category.id])}
              variants={staggerContainer(0.04)}
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
            >
              <m.div variants={fadeUp} className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-fg">{category.title}</h3>
                <span className="font-mono text-xs text-muted">{String(category.skills.length).padStart(2, '0')}</span>
              </m.div>
              <m.p variants={fadeUp} className="mt-1 text-sm text-muted">
                {category.description}
              </m.p>
              <ul className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2.5">
                {category.skills.map((skill) => {
                  const dimmed = filter !== 'all' && filter !== skill.level
                  return (
                    <m.li
                      key={skill.name}
                      variants={fadeUp}
                      className={cn(
                        'group relative flex min-h-[7.75rem] flex-col justify-between rounded-2xl border p-3 transition-[opacity,transform,border-color,box-shadow] duration-300 hover:-translate-y-1',
                        levelTile[skill.level],
                        dimmed ? 'opacity-25' : 'opacity-100',
                      )}
                    >
                      <span className="flex items-center justify-between font-mono text-[0.62rem] text-muted">
                        <span aria-hidden="true">{String(skill.number).padStart(2, '0')}</span>
                        <span aria-hidden="true" className={cn('h-2 w-2 rounded-full', levelDot[skill.level])} />
                      </span>
                      <span aria-hidden="true" className="font-display text-[1.65rem] font-semibold leading-none tracking-tight text-fg">
                        {skill.symbol}
                      </span>
                      <span>
                        <span className="block text-[0.78rem] font-medium leading-tight text-fg/90">{skill.name}</span>
                        <span className={cn('mt-1 block font-mono text-[0.6rem] uppercase tracking-wider', levelText[skill.level])}>
                          {skillLevels[skill.level].label}
                        </span>
                      </span>
                    </m.li>
                  )
                })}
              </ul>
            </m.div>
          ))}
        </div>

        <Reveal className="mt-10">
          <h3 className="font-mono text-xs uppercase tracking-[0.28em] text-muted">Also in my production toolkit</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {toolkit.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-xs text-fg/80 transition-colors hover:border-primary/40 hover:text-fg"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
