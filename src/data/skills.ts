/**
 * Skill levels are deliberately conservative:
 *  - core:     used in production work at RSPM Infotech (listed on the resume)
 *  - familiar: working knowledge / basics
 *  - learning: actively learning — used in personal work such as this portfolio
 */
export type SkillLevel = 'core' | 'familiar' | 'learning'

export interface Skill {
  name: string
  /** Two-letter "element" symbol shown on the periodic-style tile. */
  symbol: string
  level: SkillLevel
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  skills: Skill[]
}

export const skillLevels: Record<SkillLevel, { label: string; description: string }> = {
  core: { label: 'Core', description: 'Used in production work' },
  familiar: { label: 'Familiar', description: 'Working knowledge' },
  learning: { label: 'Learning', description: 'Currently learning' },
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive interfaces, dashboards and data-heavy screens.',
    skills: [
      { name: 'HTML5', symbol: 'H5', level: 'core' },
      { name: 'CSS3', symbol: 'C3', level: 'core' },
      { name: 'Bootstrap', symbol: 'Bs', level: 'core' },
      { name: 'JavaScript', symbol: 'Js', level: 'core' },
      { name: 'React.js', symbol: 'Re', level: 'core' },
      { name: 'TypeScript', symbol: 'Ts', level: 'learning' },
      { name: 'Three.js', symbol: 'Tj', level: 'learning' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Secure, layered REST APIs with authentication and RBAC.',
    skills: [
      { name: 'Node.js', symbol: 'Nd', level: 'core' },
      { name: 'Express.js', symbol: 'Ex', level: 'core' },
      { name: 'REST APIs', symbol: 'Ra', level: 'core' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Schemas, stored procedures, triggers and reporting queries.',
    skills: [
      { name: 'Microsoft SQL Server', symbol: 'Sq', level: 'core' },
      { name: 'MongoDB', symbol: 'Mg', level: 'familiar' },
      { name: 'PostgreSQL', symbol: 'Pg', level: 'familiar' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Foundations beyond JavaScript.',
    skills: [
      { name: 'Python (Basics)', symbol: 'Py', level: 'familiar' },
      { name: 'Java (Basics)', symbol: 'Jv', level: 'familiar' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, builds and deployment.',
    skills: [
      { name: 'Git', symbol: 'Gt', level: 'core' },
      { name: 'GitHub', symbol: 'Gh', level: 'core' },
      { name: 'Vite', symbol: 'Vt', level: 'learning' },
      { name: 'Vercel', symbol: 'Vc', level: 'learning' },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    description: 'Modern UI, motion and 3D for the web — the stack behind this portfolio.',
    skills: [
      { name: 'React Three Fiber', symbol: 'Rf', level: 'learning' },
      { name: 'Tailwind CSS', symbol: 'Tw', level: 'learning' },
      { name: 'GSAP', symbol: 'Gs', level: 'learning' },
      { name: 'Motion', symbol: 'Mo', level: 'learning' },
    ],
  },
]

/** Production toolkit from the resume, shown as compact chips under the grid. */
export const toolkit: string[] = [
  'React Hooks',
  'React Router',
  'Axios',
  'CoreUI',
  'AG Grid',
  'Chart.js',
  'Recharts',
  'Sequelize ORM',
  'Swagger',
  'JWT (access / refresh)',
  'bcrypt',
  'Role-Based Access Control',
  'Helmet & CORS',
  'Stored Procedures & Triggers',
  'Views & Indexes',
  'Linked Servers',
  'SQL Agent Jobs',
  'IIS / Windows Server',
  'Postman',
  'VS Code',
]
