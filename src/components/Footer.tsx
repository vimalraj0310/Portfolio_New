import { ArrowUp, Download, Mail, MapPin, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import { SectionLink } from '@/components/SectionLink'
import { LogoMark } from '@/components/ui/Logo'
import { sections } from '@/data/navigation'
import { profile } from '@/data/profile'
import { currentYear } from '@/utils/experience'

const socialLinks = [
  { label: 'LinkedIn', href: profile.social.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: profile.social.github, Icon: GithubIcon },
].filter((link) => link.href)

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
      />
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <LogoMark />
            <div>
              <p className="font-display text-lg font-semibold">{profile.name}</p>
              <p className="text-sm text-muted">{profile.role}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Building responsive web applications, REST APIs and database-driven enterprise solutions from {profile.location.short}.
          </p>
          <ul className="mt-6 flex items-center gap-3" aria-label="Social and contact links">
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.name}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-primary/60 hover:text-fg"
              >
                <Mail size={17} aria-hidden="true" />
              </a>
            </li>
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.name} on ${label} (opens in a new tab)`}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-primary/60 hover:text-fg"
                >
                  <Icon size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">Navigate</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
            {sections.map((section) => (
              <li key={section.id}>
                <SectionLink to={section.id} className="text-fg/80 transition-colors hover:text-secondary">
                  {section.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">Connect</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 text-fg/80 transition-colors hover:text-secondary">
                <Mail size={16} aria-hidden="true" className="text-primary-soft" />
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.phone.href} className="inline-flex items-center gap-3 text-fg/80 transition-colors hover:text-secondary">
                <Phone size={16} aria-hidden="true" className="text-primary-soft" />
                {profile.phone.display}
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-fg/80">
              <MapPin size={16} aria-hidden="true" className="text-primary-soft" />
              {profile.location.display}
            </li>
            <li>
              <a
                href={profile.resume.href}
                download={profile.resume.fileName}
                className="inline-flex items-center gap-3 text-fg/80 transition-colors hover:text-secondary"
              >
                <Download size={16} aria-hidden="true" className="text-primary-soft" />
                Download resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted sm:flex-row">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="text-center">Built with React, Three.js &amp; Tailwind CSS.</p>
          <SectionLink to="top" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </SectionLink>
        </div>
      </div>
    </footer>
  )
}
