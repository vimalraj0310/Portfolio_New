import { ShieldCheck } from 'lucide-react'
import { m } from 'motion/react'
import { revealViewport, staggerContainer } from '@/animations/variants'
import { ProjectCard } from '@/components/ProjectCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { projects } from '@/data/projects'

export function Projects() {
  const [featured, ...rest] = projects

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.07),transparent_65%)]" />
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            kicker="Featured projects"
            id="projects-title"
            title={
              <>
                Case studies from <span className="text-gradient">real-world</span> systems.
              </>
            }
            description="Enterprise systems for asset tracking, manufacturing, analytics, access control and business operations."
          />
          <Reveal className="lg:max-w-xs">
            <p className="flex gap-3 rounded-2xl border border-line bg-white/[0.02] p-4 text-xs leading-relaxed text-muted">
              <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-secondary" />
              Client projects are confidential. Descriptions are anonymized and visuals are representative — no client data, endpoints or
              source code are shown.
            </p>
          </Reveal>
        </div>

        <m.div className="mt-14" variants={staggerContainer(0.1)} initial="hidden" whileInView="visible" viewport={revealViewport}>
          <ProjectCard project={featured} index={0} featured />
        </m.div>

        <m.div
          className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {rest.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index + 1} />
          ))}
        </m.div>
      </div>
    </section>
  )
}
