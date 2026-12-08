export interface Service {
  title: string
  description: string
  icon: 'briefcase' | 'user' | 'atom' | 'layers' | 'webhook' | 'database' | 'dashboard' | 'rocket'
  deliverables: string[]
}

export const services: Service[] = [
  {
    title: 'Business Website Development',
    description: 'Fast, responsive websites that present your business clearly and turn visitors into enquiries.',
    icon: 'briefcase',
    deliverables: ['Responsive design', 'SEO-ready pages', 'Contact forms'],
  },
  {
    title: 'Portfolio Website Development',
    description: 'Personal brand sites for professionals and creators, with a modern look and smooth interactions.',
    icon: 'user',
    deliverables: ['Custom design', 'Animations', 'Resume integration'],
  },
  {
    title: 'React.js Development',
    description: 'Component-driven React front ends — single-page apps, dashboards and interactive interfaces.',
    icon: 'atom',
    deliverables: ['Reusable components', 'API integration', 'Routing & state'],
  },
  {
    title: 'Full Stack Web Applications',
    description: 'End-to-end applications with React, Node.js / Express and SQL Server — from requirements to deployment.',
    icon: 'layers',
    deliverables: ['Requirement analysis', 'Frontend + backend', 'Database design'],
  },
  {
    title: 'REST API Development',
    description: 'Secure, documented REST APIs with JWT authentication, role-based access and input validation.',
    icon: 'webhook',
    deliverables: ['Layered architecture', 'JWT & RBAC', 'Swagger docs'],
  },
  {
    title: 'Database Design & Integration',
    description: 'Relational schemas, stored procedures, triggers and reporting queries, integrated cleanly with your app.',
    icon: 'database',
    deliverables: ['Schema design', 'Stored procedures', 'Reports & views'],
  },
  {
    title: 'Admin Dashboard Development',
    description: 'Role-based admin panels with data grids, charts, Excel import/export and printable reports.',
    icon: 'dashboard',
    deliverables: ['Data grids', 'Charts', 'Excel & PDF exports'],
  },
  {
    title: 'Maintenance & Deployment',
    description: 'Deployment to Vercel or Windows Server / IIS, bug fixes, enhancements and ongoing maintenance.',
    icon: 'rocket',
    deliverables: ['Deployment setup', 'Bug fixes', 'Enhancements'],
  },
]
