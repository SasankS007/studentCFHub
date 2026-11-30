export interface Role {
  title: string
  type: 'Internship' | 'Full-Time' | 'Co-Op'
  location: string
  url: string
}

export interface Company {
  id: string
  name: string
  logoColor: string
  industry: string
  booth: string
  day: 'Day 1' | 'Day 2' | 'Both Days'
  hiring: Array<'Internship' | 'Full-Time' | 'Co-Op'>
  majors: string[]
  sponsorsVisa: boolean
  summary: string
  website: string
  roles: Role[]
}

/** Sample company data for the prototype. Replace with a real source later. */
export const companies: Company[] = [
  {
    id: 'aerospan',
    name: 'AeroSpan Dynamics',
    logoColor: '#1d4ed8',
    industry: 'Aerospace & Defense',
    booth: 'A-112',
    day: 'Both Days',
    hiring: ['Internship', 'Full-Time'],
    majors: ['Aerospace', 'Mechanical', 'Electrical'],
    sponsorsVisa: false,
    summary:
      'Designs next-generation propulsion and avionics systems for commercial and defense aircraft.',
    website: 'https://example.com/aerospan',
    roles: [
      {
        title: 'Propulsion Engineering Intern',
        type: 'Internship',
        location: 'Fort Worth, TX',
        url: 'https://example.com/aerospan/intern',
      },
      {
        title: 'Avionics Systems Engineer',
        type: 'Full-Time',
        location: 'Fort Worth, TX',
        url: 'https://example.com/aerospan/fulltime',
      },
    ],
  },
  {
    id: 'brightgrid',
    name: 'BrightGrid Energy',
    logoColor: '#059669',
    industry: 'Energy & Utilities',
    booth: 'B-204',
    day: 'Day 1',
    hiring: ['Internship', 'Full-Time', 'Co-Op'],
    majors: ['Electrical', 'Mechanical', 'Industrial'],
    sponsorsVisa: true,
    summary:
      'Builds smart-grid infrastructure and renewable energy storage across the Gulf Coast region.',
    website: 'https://example.com/brightgrid',
    roles: [
      {
        title: 'Grid Software Co-Op',
        type: 'Co-Op',
        location: 'Houston, TX',
        url: 'https://example.com/brightgrid/coop',
      },
      {
        title: 'Power Systems Engineer',
        type: 'Full-Time',
        location: 'Houston, TX',
        url: 'https://example.com/brightgrid/fulltime',
      },
    ],
  },
  {
    id: 'corvex',
    name: 'Corvex Semiconductors',
    logoColor: '#7c3aed',
    industry: 'Semiconductors',
    booth: 'C-301',
    day: 'Both Days',
    hiring: ['Internship', 'Full-Time'],
    majors: ['Electrical', 'Computer Engineering', 'Materials'],
    sponsorsVisa: true,
    summary:
      'Fabricates high-performance chips for data centers, powering the next wave of AI compute.',
    website: 'https://example.com/corvex',
    roles: [
      {
        title: 'Design Verification Intern',
        type: 'Internship',
        location: 'Austin, TX',
        url: 'https://example.com/corvex/intern',
      },
      {
        title: 'Silicon Design Engineer',
        type: 'Full-Time',
        location: 'Austin, TX',
        url: 'https://example.com/corvex/fulltime',
      },
    ],
  },
  {
    id: 'dataforge',
    name: 'DataForge Labs',
    logoColor: '#db2777',
    industry: 'Software & Data',
    booth: 'D-108',
    day: 'Day 2',
    hiring: ['Internship', 'Full-Time'],
    majors: ['Computer Science', 'Computer Engineering'],
    sponsorsVisa: true,
    summary:
      'A fast-growing analytics platform helping enterprises turn raw data into real-time decisions.',
    website: 'https://example.com/dataforge',
    roles: [
      {
        title: 'Software Engineering Intern',
        type: 'Internship',
        location: 'Remote / Dallas, TX',
        url: 'https://example.com/dataforge/intern',
      },
      {
        title: 'Full-Stack Engineer',
        type: 'Full-Time',
        location: 'Dallas, TX',
        url: 'https://example.com/dataforge/fulltime',
      },
    ],
  },
  {
    id: 'evertonchem',
    name: 'Everton Chemical',
    logoColor: '#ea580c',
    industry: 'Chemical & Process',
    booth: 'E-215',
    day: 'Both Days',
    hiring: ['Internship', 'Full-Time', 'Co-Op'],
    majors: ['Chemical', 'Industrial', 'Mechanical'],
    sponsorsVisa: false,
    summary:
      'Operates sustainable process plants producing specialty polymers and advanced materials.',
    website: 'https://example.com/everton',
    roles: [
      {
        title: 'Process Engineering Co-Op',
        type: 'Co-Op',
        location: 'Baytown, TX',
        url: 'https://example.com/everton/coop',
      },
      {
        title: 'Process Engineer',
        type: 'Full-Time',
        location: 'Baytown, TX',
        url: 'https://example.com/everton/fulltime',
      },
    ],
  },
  {
    id: 'ferrolink',
    name: 'FerroLink Robotics',
    logoColor: '#0891b2',
    industry: 'Robotics & Automation',
    booth: 'F-120',
    day: 'Day 1',
    hiring: ['Internship', 'Full-Time'],
    majors: ['Mechanical', 'Electrical', 'Computer Engineering'],
    sponsorsVisa: true,
    summary:
      'Develops autonomous mobile robots for warehouse logistics and advanced manufacturing lines.',
    website: 'https://example.com/ferrolink',
    roles: [
      {
        title: 'Robotics Software Intern',
        type: 'Internship',
        location: 'Plano, TX',
        url: 'https://example.com/ferrolink/intern',
      },
      {
        title: 'Controls Engineer',
        type: 'Full-Time',
        location: 'Plano, TX',
        url: 'https://example.com/ferrolink/fulltime',
      },
    ],
  },
  {
    id: 'granite',
    name: 'Granite Peak Construction',
    logoColor: '#4b5563',
    industry: 'Civil & Construction',
    booth: 'G-118',
    day: 'Day 2',
    hiring: ['Internship', 'Full-Time'],
    majors: ['Civil', 'Industrial', 'Environmental'],
    sponsorsVisa: false,
    summary:
      'Leads large-scale civil infrastructure projects, from highways to water treatment facilities.',
    website: 'https://example.com/granite',
    roles: [
      {
        title: 'Field Engineering Intern',
        type: 'Internship',
        location: 'San Antonio, TX',
        url: 'https://example.com/granite/intern',
      },
      {
        title: 'Project Engineer',
        type: 'Full-Time',
        location: 'San Antonio, TX',
        url: 'https://example.com/granite/fulltime',
      },
    ],
  },
  {
    id: 'heliant',
    name: 'Heliant Biomedical',
    logoColor: '#be123c',
    industry: 'Biomedical & Healthcare',
    booth: 'H-222',
    day: 'Both Days',
    hiring: ['Internship', 'Full-Time'],
    majors: ['Biomedical', 'Electrical', 'Mechanical'],
    sponsorsVisa: true,
    summary:
      'Creates implantable medical devices and diagnostic equipment used in hospitals nationwide.',
    website: 'https://example.com/heliant',
    roles: [
      {
        title: 'Biomedical R&D Intern',
        type: 'Internship',
        location: 'Houston, TX',
        url: 'https://example.com/heliant/intern',
      },
      {
        title: 'Device Design Engineer',
        type: 'Full-Time',
        location: 'Houston, TX',
        url: 'https://example.com/heliant/fulltime',
      },
    ],
  },
]

export const industries = Array.from(new Set(companies.map((c) => c.industry))).sort()
export const allMajors = Array.from(new Set(companies.flatMap((c) => c.majors))).sort()
