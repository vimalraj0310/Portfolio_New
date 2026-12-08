import { ArrowLeft, FolderOpen } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { Seo } from '@/components/Seo'
import { SectionLink } from '@/components/SectionLink'
import { buttonClasses } from '@/components/ui/buttonStyles'

export function NotFound() {
  const { pathname } = useLocation()

  return (
    <section aria-labelledby="not-found-title" className="relative isolate flex min-h-[85svh] items-center overflow-hidden pb-20 pt-32">
      <Seo title="Page not found | Vimalraj" description="The page you're looking for doesn't exist or has moved." path={pathname} noindex />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_62%)]" />
      </div>
      <div className="container-page text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-secondary">Error 404</p>
        <h1 id="not-found-title" className="text-gradient mt-5 text-5xl font-semibold tracking-tight sm:text-7xl md:text-8xl">
          Lost in space.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Let&rsquo;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className={buttonClasses('primary', 'lg')}>
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <SectionLink to="projects" className={buttonClasses('secondary', 'lg')}>
            <FolderOpen size={18} aria-hidden="true" />
            View projects
          </SectionLink>
        </div>
      </div>
    </section>
  )
}
