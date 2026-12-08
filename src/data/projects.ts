/**
 * Project case studies.
 *
 * Confidentiality: company/client projects are described in anonymized form.
 * No client names, real data, credentials, endpoints, screenshots or source
 * code are included — visuals are illustrative representations rendered in
 * code (see components/ProjectVisual.tsx).
 *
 * Keep this file free of React/browser imports: vite.config.ts reads it at
 * build time to generate sitemap.xml.
 */

export type ProjectVisualVariant = 'asset' | 'tooling' | 'oee' | 'erp' | 'vehicle' | 'hr' | 'inventory'

export interface ProjectFeature {
  title: string
  description: string
}

export interface Project {
  slug: string
  title: string
  category: string
  /** Confidential company/client work — source, demo and real screenshots are never shown. */
  confidential: boolean
  role: string
  domain: string
  summary: string
  overview: string
  problem: string
  solution: string
  features: ProjectFeature[]
  stack: string[]
  visual: ProjectVisualVariant
  /** Public live demo URL, if one exists. */
  liveUrl?: string
  /** Public repository URL, if one exists. */
  githubUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'asset-tracking-management-system',
    title: 'Asset Tracking Management System',
    category: 'Enterprise · RFID',
    confidential: true,
    role: 'Full Stack Developer',
    domain: 'Asset management',
    summary:
      'RFID-based enterprise system for registering assets, tracking custody and movement, and auditing them in real time.',
    overview:
      'An enterprise asset management application in which every physical asset carries an RFID label and is mapped in the system. It covers the asset lifecycle — registration, custody, movement, audit, depreciation and purchase history — with dashboards and reports for administrators.',
    problem:
      'Organizations with large numbers of physical assets struggle to know where each asset is, who is responsible for it and whether it has left an authorized area. Manual registers and periodic physical counts are slow and error-prone, which makes misplacement and theft hard to detect.',
    solution:
      'I built the application, API and database layers on top of RFID read data delivered by the integration layer. Each asset is registered and linked to its RFID tag, mapped to the employee who holds it and monitored for movement outside designated zones — with role-based access so each team only sees the modules it needs.',
    features: [
      {
        title: 'Asset registration & management',
        description: 'Register assets, map each one to its RFID label and maintain complete asset records.',
      },
      {
        title: 'Employee–asset custody',
        description: 'Employee–asset mapping shows who holds an asset at any given time.',
      },
      {
        title: 'Zone movement alerts',
        description: 'Real-time alerts when assets move outside designated zones, driven by RFID read data.',
      },
      {
        title: 'Audit & theft control',
        description: 'Asset audit and theft-control modules built on RFID reads.',
      },
      {
        title: 'Depreciation & purchase history',
        description: 'Depreciation management and purchase history for every asset.',
      },
      {
        title: 'Role-based access',
        description: 'JWT login with role-based module permissions.',
      },
      {
        title: 'Reporting & dashboards',
        description: 'Dashboards and reports that summarize asset status, custody and audits.',
      },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'Microsoft SQL Server', 'JWT', 'Bootstrap', 'RFID data'],
    visual: 'asset',
  },
  {
    slug: 'manufacturing-tool-tracking',
    title: 'Manufacturing Tool Tracking Application',
    category: 'Manufacturing · RFID',
    confidential: true,
    role: 'Full Stack Developer',
    domain: 'Manufacturing operations',
    summary:
      'Shop-floor application for machine-wise tool tracking with RFID, manual tool assignment workflows and production and shift reports.',
    overview:
      'A manufacturing monitoring application that tracks which tools are in use on which machine. Tool identification uses RFID integration, manual assignment workflows cover tools issued by hand, and production and shift reports give supervisors a consolidated view.',
    problem:
      'On a busy shop floor, tools move constantly between machines and the tool store. Without a reliable record of which tool is on which machine, teams lose time locating tools, tool usage is hard to attribute to production, and each shift has limited visibility.',
    solution:
      'The application maps tools to machines using RFID data and provides manual assignment screens for issuing and returning tools by hand. Production and shift reports turn tool and machine records into information supervisors can act on.',
    features: [
      {
        title: 'Machine-wise tool tracking',
        description: 'See which tools are assigned to each machine on the shop floor.',
      },
      {
        title: 'RFID integration',
        description: 'Tool identification and movement recorded from RFID read data.',
      },
      {
        title: 'Manual tool assignment',
        description: 'Workflows for issuing, assigning and returning tools by hand when needed.',
      },
      {
        title: 'Manufacturing monitoring',
        description: 'A monitoring view of tools and machines across the floor.',
      },
      {
        title: 'Production & shift reports',
        description: 'Reports organized by production and by shift for supervisors.',
      },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'Microsoft SQL Server', 'RFID data'],
    visual: 'tooling',
  },
  {
    slug: 'oee-monitoring-application',
    title: 'OEE Monitoring Application',
    category: 'Industrial IoT · Analytics',
    confidential: true,
    role: 'Full Stack Developer',
    domain: 'Manufacturing analytics',
    summary:
      'Machine performance monitoring on live PLC data — OEE, downtime and loss analysis, maintenance workflows and production reports.',
    overview:
      'A machine performance monitoring application built on live PLC data captured into SQL Server by the integration team. It tracks Overall Equipment Effectiveness — availability, performance and quality — along with uptime and downtime, and presents them as dashboards and reports for shift supervisors and plant managers.',
    problem:
      'Plant teams need to know how effectively each machine runs and why production is lost. When stoppage causes are not recorded and performance data stays inside machine controllers, losses are hard to quantify and improvement work lacks evidence.',
    solution:
      'I designed SQL Server stored procedures and views that produce shift-wise, hour-wise and part-wise OEE and loss reports from PLC data, built downtime-reason logging so operators record the cause of every stoppage, and delivered dashboards for supervisors and managers.',
    features: [
      {
        title: 'OEE metrics',
        description: 'Availability, performance and quality tracked alongside uptime and downtime.',
      },
      {
        title: 'Production tracking',
        description: 'Shift-wise, hour-wise and part-wise production views.',
      },
      {
        title: 'Downtime & loss analysis',
        description: 'Operators log a reason for every machine stoppage; loss reports summarize the causes.',
      },
      {
        title: 'Maintenance workflows',
        description: 'Workflows that connect recorded stoppages with maintenance activity.',
      },
      {
        title: 'Production reports',
        description: 'Dashboards and reports built with Chart.js and Recharts for supervisors and plant managers.',
      },
    ],
    stack: ['React.js', 'Node.js', 'Microsoft SQL Server', 'Chart.js', 'Recharts', 'Bootstrap', 'PLC data'],
    visual: 'oee',
  },
  {
    slug: 'erp-manufacturing-sales-tracker',
    title: 'ERP Solution — Manufacturing & Sales Tracker',
    category: 'Enterprise · ERP',
    confidential: true,
    role: 'Full Stack Developer',
    domain: 'ERP & supply chain',
    summary:
      'Full-scale ERP covering procurement, production, inventory, sales and dispatch — with GST e-Invoice and E-Way Bill formats.',
    overview:
      'An ERP application that follows the business flow from raw material procurement through production, inventory, sales and dispatch, with role-based dashboards for management, warehouse and sales teams.',
    problem:
      'When procurement, production, stock and sales are tracked in separate sheets or tools, quantities drift out of sync, invoicing becomes manual and management lacks a dependable picture of stock movement.',
    solution:
      'I built Work Order, Delivery Note and Invoice modules on a SQL Server backend that validates quantities at the database level with triggers, generated GST e-Invoice (IRN) and E-Way Bill print formats, and designed role-based dashboards with seller-wise product traceability.',
    features: [
      {
        title: 'End-to-end business flow',
        description: 'Raw material procurement, production, inventory, sales and dispatch in one system.',
      },
      {
        title: 'Work Order, Delivery Note & Invoice',
        description: 'Core transaction modules for the manufacturing and sales cycle.',
      },
      {
        title: 'Database-level validation',
        description: 'Quantity validation enforced with SQL Server triggers.',
      },
      {
        title: 'GST e-Invoice & E-Way Bill',
        description: 'GST e-Invoice (IRN) and E-Way Bill print formats.',
      },
      {
        title: 'Seller-wise traceability',
        description: 'Product traceability with real-time visibility of stock movement.',
      },
      {
        title: 'Role-based dashboards',
        description: 'Dashboards for management, warehouse and sales teams.',
      },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'Microsoft SQL Server', 'Stored Procedures & Triggers', 'REST APIs', 'RBAC', 'Git'],
    visual: 'erp',
  },
  {
    slug: 'vehicle-management-system',
    title: 'Vehicle Management System',
    category: 'Access Control · RFID',
    confidential: true,
    role: 'Full Stack Developer',
    domain: 'Gate & vehicle access',
    summary:
      'Web application for RFID-based gate access control — vehicle IN/OUT logs, not-exited alerts and gate reports.',
    overview:
      'The web application for an RFID-based vehicle access control system that uses windshield-mounted RFID tags. Gate-wise RFID reads become vehicle IN/OUT logs with timestamps and driver details, with alerts and admin dashboards on top.',
    problem:
      'Manual gate registers make vehicle logging slow and make simple questions hard to answer: which vehicles are inside right now, when did they enter, and who was driving?',
    solution:
      'I developed the application that processes gate-wise RFID reads into IN/OUT logs, raises real-time alerts for vehicles that entered but have not exited, and gives administrators screens for vehicle registration, RFID tag mapping and gate-log reporting.',
    features: [
      {
        title: 'IN/OUT logging',
        description: 'Gate-wise RFID reads processed into IN/OUT logs with timestamp and driver details.',
      },
      {
        title: 'Not-exited alerts',
        description: 'Real-time alerts for vehicles that entered but have not exited.',
      },
      {
        title: 'Vehicle registration & RFID mapping',
        description: 'Register vehicles and map their windshield RFID tags.',
      },
      {
        title: 'Gate-log reporting',
        description: 'Admin dashboards and reports over gate activity.',
      },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'Microsoft SQL Server', 'Bootstrap', 'RFID gate data'],
    visual: 'vehicle',
  },
  {
    slug: 'hr-management-system',
    title: 'HR Management System',
    category: 'Business Application',
    confidential: false,
    role: 'Full Stack Developer',
    domain: 'Human resources',
    summary: 'Employee management, attendance tracking and payroll-related workflows with a dashboard and reports.',
    overview:
      'A human resources application that brings employee records, attendance and payroll-related workflows into one system, with a dashboard and reports for HR teams.',
    problem:
      'HR teams that track employees, attendance and payroll inputs across spreadsheets spend significant time reconciling data and preparing reports, and mistakes carry through to payroll.',
    solution:
      'A centralized web application with employee management, attendance tracking and payroll-related workflows, plus dashboard and reporting views that summarize workforce data.',
    features: [
      {
        title: 'Employee management',
        description: 'Create and maintain employee records in one place.',
      },
      {
        title: 'Attendance tracking',
        description: 'Record and review employee attendance.',
      },
      {
        title: 'Payroll-related workflows',
        description: 'Workflows that prepare the inputs payroll depends on.',
      },
      {
        title: 'Dashboard & reporting',
        description: 'A dashboard and reports summarizing workforce and attendance data.',
      },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'Microsoft SQL Server'],
    visual: 'hr',
  },
  {
    slug: 'inventory-management-system',
    title: 'Inventory Management System',
    category: 'Business Application',
    confidential: false,
    role: 'Full Stack Developer',
    domain: 'Inventory',
    summary: 'Product management, stock in/out transactions, authentication and inventory reports.',
    overview:
      'An inventory application for managing products and recording stock movements, protected by user authentication and backed by inventory reports.',
    problem:
      'Without a system of record for stock in and stock out, businesses lose track of quantities on hand, discover shortages late and cannot report reliably on inventory.',
    solution:
      'A web application to manage the product catalogue, record stock-in and stock-out transactions, restrict access through authentication and produce inventory reports.',
    features: [
      {
        title: 'Product management',
        description: 'Add, update and organize products in the catalogue.',
      },
      {
        title: 'Stock in / out',
        description: 'Record stock-in and stock-out transactions to keep quantities current.',
      },
      {
        title: 'Authentication',
        description: 'Access restricted to signed-in users.',
      },
      {
        title: 'Inventory reports',
        description: 'Reports on stock levels and movements.',
      },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'Microsoft SQL Server'],
    visual: 'inventory',
  },
]

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
