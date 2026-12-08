/**
 * Personal profile — single source of truth for contact details and identity.
 * Every value here is taken from the resume. Update this file to change the
 * details shown across the site (hero, contact, footer, SEO metadata).
 *
 * Keep this file free of React/browser imports: vite.config.ts reads it at
 * build time to generate structured data (JSON-LD).
 */

export interface SocialLinks {
  /** Full profile URL, e.g. https://www.linkedin.com/in/your-handle — leave empty to hide. */
  linkedin: string
  /** Full profile URL, e.g. https://github.com/your-handle — leave empty to hide. */
  github: string
}

export interface Profile {
  name: string
  fullName: string
  role: string
  /** Rendered in the hero as "Full Stack Developer | React.js | Node.js | Three.js". */
  headline: readonly string[]
  /** First day in the current role (ISO date). Years of experience are computed from this. */
  careerStart: string
  location: {
    display: string
    short: string
    city: string
    region: string
    country: string
  }
  email: string
  phone: { display: string; href: string }
  social: SocialLinks
  resume: { href: string; fileName: string }
  availability: string
  tagline: string
  languages: readonly { name: string; level: string }[]
}

export const profile: Profile = {
  name: 'Vimalraj',
  fullName: 'M. Vimalraj',
  role: 'Full Stack Developer',
  headline: ['Full Stack Developer', 'React.js', 'Node.js', 'Three.js'],
  careerStart: '2023-09-01',
  location: {
    display: 'Kovur, Chennai, India',
    short: 'Chennai, India',
    city: 'Chennai',
    region: 'Tamil Nadu',
    country: 'IN',
  },
  email: 'vimalraj31018@gmail.com',
  phone: { display: '+91 91767 08282', href: 'tel:+919176708282' },
  social: {
    linkedin: 'https://www.linkedin.com/in/vimalraj-m-680b77259/',
    github: 'https://github.com/vimalraj0310',
  },
  resume: {
    href: '/Vimalraj_Full_Stack_Developer_Resume.pdf',
    fileName: 'Vimalraj_Full_Stack_Developer_Resume.pdf',
  },
  availability: 'Open to full-time roles & freelance projects',
  tagline:
    'I build responsive web applications, enterprise management systems, REST APIs and database-driven solutions. I enjoy transforming business requirements into practical software solutions.',
  languages: [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Professional proficiency' },
  ],
}
