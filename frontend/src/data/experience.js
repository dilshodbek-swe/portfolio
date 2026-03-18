// Content for the /experience page (source: CV).
// Work, education and community are kept separate so each gets its own section.
// Numbers inside bullets are highlighted automatically.

export const summary = {
  role: 'Frontend Developer',
  location: 'Budapest, Hungary',
  availability: 'Available 20–30 hours/week',
  text:
    'Frontend-focused developer with 2 years of experience shipping React and TypeScript applications end to end — from UI and admin tools to NestJS APIs and PostgreSQL.',
}

export const stats = [
  { value: 2, suffix: '+', label: 'years shipping React & TypeScript' },
  { value: 55, label: 'retail stores on a system I build for' },
  { value: 10, prefix: '+', suffix: '%', label: 'booking conversion after redesign' },
  { value: 80, suffix: '%', label: 'test coverage on critical modules' },
  { value: 1100, label: 'hackathon & workshop participants' },
]

// Professional experience, shown as a git-graph timeline.
export const work = [
  {
    id: 'freelance',
    lane: 'work',
    head: true,
    title: 'Freelance Frontend Developer',
    org: 'Self-employed',
    period: 'Feb 2026 – Present',
    location: 'Remote',
    clients: [
      {
        name: 'DILMUSS',
        note: '55-store fashion retailer',
        links: [
          { label: 'shop.dilmuss.com', href: 'https://shop.dilmuss.com' },
          { label: 'wms.dilmuss.uz', href: 'https://wms.dilmuss.uz' },
        ],
        stack: ['React', 'TypeScript', 'Vite', 'NestJS', 'Express', 'Prisma', 'PostgreSQL'],
        bullets: [
          'Built Collections and Discounts for a live e-commerce platform (~3,000 products, 218 collections): server-rendered pages with filtering, sorting, pagination and tiered discounts up to 80% off.',
          'Built admin tools and NestJS API endpoints for managing collections and discounts — promo codes with validity periods, minimum order amounts and usage limits, with role-based access for sellers and content managers.',
          'Building 12+ modules and views for a warehouse management system integrated with Billz POS/ERP: purchase orders, reorder suggestions, goods receipt, putaway, transfers, cycle counts and an item locator.',
        ],
      },
      {
        name: 'Profter',
        note: 'roofing and gutter services',
        stack: ['Node.js', 'Telegram Bot', 'React'],
        bullets: [
          'Built an end-to-end hiring pipeline: a Node.js Telegram bot for candidate applications, connected to a React review interface in the company’s recruitment system.',
        ],
      },
    ],
  },
  {
    id: 'unicorp',
    lane: 'work',
    title: 'Frontend Developer',
    org: 'UNICORP',
    period: 'Dec 2024 – Aug 2025',
    location: 'Tashkent, Uzbekistan',
    stack: ['React', 'Tailwind CSS', 'Figma', 'Jest'],
    bullets: [
      'Built and launched a hotel booking app handling thousands of users, redesigning the multi-step reservation flow and increasing conversion by 10%.',
      'Turned Figma designs into a mobile-first UI library of 25+ reusable Tailwind CSS components, used across all app screens and speeding up new feature work.',
      'Set up a Jest testing strategy reaching 80% coverage on critical modules, cutting post-release bugs by 30%.',
    ],
  },
]

export const education = [
  {
    id: 'elte',
    degree: 'MSc in Computer Science',
    school: 'Eötvös Loránd University (ELTE)',
    period: 'Sep 2025 – Jul 2028',
    start: '2025-09-01',
    end: '2028-07-31',
    location: 'Budapest, Hungary',
    status: 'in progress',
    badges: ['Stipendium Hungaricum Scholarship'],
    note: 'Full Hungarian government scholarship.',
  },
  {
    id: 'ajou',
    degree: 'BSc in Electrical and Computer Engineering',
    school: 'Ajou University in Tashkent',
    period: 'Sep 2021 – May 2025',
    start: '2021-09-01',
    end: '2025-05-31',
    location: 'Tashkent, Uzbekistan',
    status: 'graduated',
    gpa: { value: '4.21', of: '4.5', label: 'top 5 of the faculty' },
    badges: ['Rector’s Gold Medal'],
    coursework: ['DSA', 'Operating Systems', 'Networks', 'Cybersecurity'],
  },
]

export const community = {
  id: 'gdsc',
  role: 'Team Lead',
  org: 'Google Developer Student Club',
  short: 'GDSC',
  period: 'Aug 2023 – Jul 2024',
  location: 'Tashkent, Uzbekistan',
  stats: [
    { value: 200, suffix: '+', label: 'students in the community' },
    { value: 8, label: 'hackathons & workshops' },
    { value: 1100, label: 'participants in total' },
    { value: 6, label: 'core team members' },
  ],
  topics: ['Web', 'Cloud', 'AI'],
  bullets: [
    'Selected by Google to lead a university tech community of 200+ students.',
    'Organized 8 hackathons and workshops on Web, Cloud and AI with 1,100 total participants.',
    'Managed a core team of 6 students and brought in Google experts and industry speakers as mentors.',
  ],
}

export const languages = [
  { name: 'English', level: 'fluent' },
  { name: 'Uzbek', level: 'native' },
  { name: 'Hungarian', level: 'beginner' },
]
