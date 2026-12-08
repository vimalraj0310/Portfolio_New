import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, Lock } from 'lucide-react'
import { m } from 'motion/react'
import { Link, useParams } from 'react-router'
import { fadeUp, revealViewport, staggerContainer } from '@/animations/variants'
import { GithubIcon } from '@/components/icons/BrandIcons'
import { NotFound } from '@/components/NotFound'
import { ProjectVisual } from '@/components/ProjectVisual'
import { SectionLink } from '@/components/SectionLink'
import { Seo } from '@/components/Seo'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { Chip } from '@/components/ui/Chip'
import { Reveal } from '@/components/ui/Reveal'
import { getProjectBySlug, projects } from '@/data/projects'

function CaseBlock({ number, title, children }: { number: string; title: string; children: string }) {
  return (
    <Reveal as="article">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-secondary">{number}</p>
      <h2 className="mt-3 text-2xl font-semibold text-fg sm:text-3xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{children}</p>
    </Reveal>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) return <NotFound />

  const index = projects.indexOf(project)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const hasLinks = Boolean(project.liveUrl || project.githubUrl)

  return (
    <article aria-labelledby="project-title" className="relative pb-24 pt-32 md:pt-36">
      <Seo
        title={`${project.title} — Case Study | Vimalraj`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        type="article"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem]">
        <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
        <div className="absolute left-1/4 top-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2),transparent_62%)]" />
      </div>

      <div className="container-page">
        <SectionLink to="projects" className="inline-flex items-center gap-2 rounded-full text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={16} aria-hidden="true" />
          All projects
        </SectionLink>

        <m.header className="mt-8 max-w-4xl" variants={staggerContainer(0.08)} initial="hidden" animate="visible">
          <m.div variants={fadeUp} className="flex flex-wrap items-center gap-2">
            <Chip tone="secondary">{project.category}</Chip>
            {project.confidential ? (
              <Chip>
                <Lock size={11} aria-hidden="true" />
                Confidential client project
              </Chip>
            ) : null}
          </m.div>
          <m.h1 id="project-title" variants={fadeUp} className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl md:text-6xl">
            {project.title}
          </m.h1>
          <m.p variants={fadeUp} className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">
            {project.summary}
          </m.p>
        </m.header>

        <Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {[
              { term: 'Role', detail: project.role },
              { term: 'Domain', detail: project.domain },
              { term: 'Type', detail: project.confidential ? 'Enterprise · confidential' : 'Business application' },
              { term: 'Stack', detail: `${project.stack.length} technologies` },
            ].map((item) => (
              <div key={item.term} className="bg-night-2 p-5">
                <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">{item.term}</dt>
                <dd className="mt-1.5 text-sm font-medium text-fg sm:text-base">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <figure className="mt-10">
            <div className="overflow-hidden rounded-3xl border border-line bg-[#0A0F1C]">
              <div className="aspect-[16/10] w-full">
                <ProjectVisual variant={project.visual} title={project.title} />
              </div>
            </div>
            <figcaption className="mt-3 text-center text-xs text-muted">
              Representative visual drawn for this portfolio — not a screenshot and not real client data.
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-8">
            <CaseBlock number="01" title="Overview">
              {project.overview}
            </CaseBlock>
            <CaseBlock number="02" title="Business problem">
              {project.problem}
            </CaseBlock>
            <CaseBlock number="03" title="Solution">
              {project.solution}
            </CaseBlock>

            <section aria-labelledby="features-title">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-secondary">04</p>
                <h2 id="features-title" className="mt-3 text-2xl font-semibold text-fg sm:text-3xl">
                  Key features
                </h2>
              </Reveal>
              <m.ul
                className="mt-6 grid gap-3 sm:grid-cols-2"
                variants={staggerContainer(0.06)}
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
              >
                {project.features.map((feature) => (
                  <m.li key={feature.title} variants={fadeUp} className="card-surface rounded-2xl p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-linear-to-br from-primary/40 to-secondary/30 text-fg">
                        <Check size={14} aria-hidden="true" />
                      </span>
                      <h3 className="font-medium text-fg">{feature.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{feature.description}</p>
                  </m.li>
                ))}
              </m.ul>
            </section>
          </div>

          <aside className="lg:col-span-4" aria-label="Project details">
            <div className="space-y-4 lg:sticky lg:top-28">
              <Reveal className="card-surface rounded-3xl p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.24em] text-muted">Technology stack</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Chip tone="primary">{tech}</Chip>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="card-surface rounded-3xl p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.24em] text-muted">Links</h2>
                {hasLinks ? (
                  <div className="mt-4 flex flex-col gap-2">
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses('primary', 'md')}>
                        <ExternalLink size={16} aria-hidden="true" />
                        Live demo
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses('secondary', 'md')}>
                        <GithubIcon size={16} />
                        Source code
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-3 flex gap-2.5 text-sm leading-relaxed text-muted">
                    <Lock size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-secondary" />
                    {project.confidential
                      ? 'This is a confidential client project, so the live system and source code are not public. Happy to walk through the architecture in an interview.'
                      : 'The source code and a live demo are not publicly available.'}
                  </p>
                )}
              </Reveal>

              <Reveal className="relative overflow-hidden rounded-3xl border border-primary/25 bg-linear-to-br from-primary/[0.16] to-secondary/[0.06] p-6">
                <h2 className="text-lg font-semibold text-fg">Need something similar?</h2>
                <p className="mt-2 text-sm text-muted">Let&rsquo;s talk about your requirements and how I can help.</p>
                <SectionLink to="contact" className={buttonClasses('primary', 'md', 'mt-5')}>
                  Get in touch
                  <ArrowUpRight size={16} aria-hidden="true" />
                </SectionLink>
              </Reveal>
            </div>
          </aside>
        </div>

        <nav aria-label="More projects" className="mt-24 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          <Link
            to={`/projects/${previous.slug}`}
            className="card-surface group rounded-2xl p-6 transition-colors duration-300 hover:border-primary/40"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
              <ArrowLeft size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
              Previous project
            </span>
            <span className="mt-3 block text-lg font-semibold text-fg">{previous.title}</span>
          </Link>
          <Link
            to={`/projects/${next.slug}`}
            className="card-surface group rounded-2xl p-6 text-right transition-colors duration-300 hover:border-primary/40"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
              Next project
              <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="mt-3 block text-lg font-semibold text-fg">{next.title}</span>
          </Link>
        </nav>
      </div>
    </article>
  )
}
