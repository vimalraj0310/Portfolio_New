export interface ExperienceHighlight {
  area: string
  icon: 'layers' | 'server' | 'shield' | 'database' | 'refresh' | 'radio' | 'layout' | 'file' | 'rocket' | 'users'
  text: string
}

export interface ExperienceEntry {
  company: string
  location: string
  role: string
  /** ISO date of the first day in the role. */
  start: string
  /** ISO date of the last day, or null while the role is current. */
  end: string | null
  summary: string
  highlights: ExperienceHighlight[]
  stack: string[]
}

export const experience: ExperienceEntry[] = [
  {
    company: 'RSPM Infotech Pvt. Ltd.',
    location: 'Chennai, India',
    role: 'Full Stack Developer',
    start: '2023-09-01',
    end: null,
    summary:
      'I develop and maintain full-stack RFID and Industrial IoT enterprise applications — from requirement gathering with clients through database design, API development and responsive front ends to production deployment.',
    highlights: [
      {
        area: 'Full-stack delivery',
        icon: 'layers',
        text: 'Developed and maintained full-stack web applications with React.js and Node.js, from requirement gathering to production deployment.',
      },
      {
        area: 'REST APIs',
        icon: 'server',
        text: 'Designed and built RESTful APIs with Node.js and Express.js using a layered architecture (routes, controllers, services), documented with Swagger.',
      },
      {
        area: 'Security',
        icon: 'shield',
        text: 'Implemented JWT authentication (access/refresh tokens), bcrypt password hashing and role-based access control middleware; secured APIs with input validation, parameterized queries, CORS and Helmet.',
      },
      {
        area: 'SQL Server',
        icon: 'database',
        text: 'Integrated Microsoft SQL Server with backend services — designed and optimized stored procedures, triggers, views and indexes for transactions, validations and reporting.',
      },
      {
        area: 'Data synchronization',
        icon: 'refresh',
        text: 'Built data synchronization between SQL Server and external systems (Oracle, MySQL) using Linked Servers and scheduled SQL Agent jobs.',
      },
      {
        area: 'RFID & IoT workflows',
        icon: 'radio',
        text: 'Implemented RFID-based tracking and enterprise workflows on read data delivered by the hardware integration team — real-time asset tracking, stock audit and theft control.',
      },
      {
        area: 'Dashboards & UI',
        icon: 'layout',
        text: 'Developed responsive dashboards and management screens with React.js, CoreUI, Bootstrap and AG Grid, with charts built in Chart.js and Recharts.',
      },
      {
        area: 'Documents & data',
        icon: 'file',
        text: 'Developed Excel bulk upload and export features, and PDF / print layouts including GST e-Invoice and E-Way Bill formats.',
      },
      {
        area: 'Testing & deployment',
        icon: 'rocket',
        text: 'Tested, debugged and deployed multiple React and Node.js applications on Windows Server with IIS under a single domain using path-based routing.',
      },
      {
        area: 'Collaboration',
        icon: 'users',
        text: 'Collaborated with cross-functional teams and clients on business requirements and software enhancements; maintained source code with Git and GitHub.',
      },
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'Microsoft SQL Server',
      'JWT & RBAC',
      'Sequelize',
      'Swagger',
      'AG Grid',
      'Chart.js',
      'Recharts',
      'IIS',
      'Git',
    ],
  },
]

export interface TimelineItem {
  period: string
  title: string
  place?: string
  description: string
  kind: 'education' | 'work' | 'learning'
}

/** Only dated facts from the resume — no invented milestones. */
export const timeline: TimelineItem[] = [
  {
    period: '2019 — 2022',
    title: 'Bachelor of Computer Applications',
    place: 'SMASC Degree College',
    description: 'Built my foundations in programming, databases and web technologies. Graduated with a CGPA of 7.2.',
    kind: 'education',
  },
  {
    period: 'Sep 2023',
    title: 'Joined RSPM Infotech as a Full Stack Developer',
    place: 'Chennai',
    description: 'Started building production web applications with React.js, Node.js, Express.js and Microsoft SQL Server.',
    kind: 'work',
  },
  {
    period: '2023 — Present',
    title: 'Enterprise RFID & Industrial IoT solutions',
    place: 'RSPM Infotech',
    description:
      'Delivering asset tracking, ERP, machine OEE monitoring and RFID vehicle access control applications — application, API, database and reporting layers, end to end.',
    kind: 'work',
  },
  {
    period: 'Now',
    title: 'Expanding into TypeScript & 3D web',
    description: 'Learning TypeScript, Three.js, React Three Fiber and motion design — this portfolio is part of that journey.',
    kind: 'learning',
  },
]
