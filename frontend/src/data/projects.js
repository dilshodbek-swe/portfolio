// Projects shown on the /projects page.

// Real-world work (facts from the CV / experience timeline).
// `accent` tints the card, `url` is shown in the mock browser bar.
// `link` = live site, `code` = public repos, `private` = client work with closed source.
export const featured = [
  {
    id: 'dilmuss-shop',
    title: 'DILMUSS Shop',
    tagline: 'Collections & discounts for a live e-commerce platform',
    client: 'DILMUSS · 55-store fashion retailer',
    year: '2026',
    status: 'live',
    accent: '#38bdf8',
    url: 'shop.dilmuss.com',
    link: 'https://shop.dilmuss.com',
    code: [],
    private: 'Built for a client — source code is private',
    description:
      'Server-rendered collection pages with filtering, sorting and pagination, plus admin tools and NestJS endpoints for promo codes with validity periods, minimum orders and usage limits.',
    metrics: [
      { value: '~3,000', label: 'products' },
      { value: '218', label: 'collections' },
      { value: '80%', label: 'max tiered discount' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'NestJS', 'Prisma', 'PostgreSQL'],
  },
  {
    id: 'dilmuss-wms',
    title: 'DILMUSS WMS',
    tagline: 'Warehouse management integrated with Billz POS/ERP',
    client: 'DILMUSS · 55-store fashion retailer',
    year: '2026',
    status: 'building',
    accent: '#34d399',
    url: 'wms.dilmuss.uz',
    link: 'https://wms.dilmuss.uz',
    code: [],
    private: 'Built for a client — source code is private',
    description:
      'Modules and views for purchase orders, reorder suggestions, goods receipt, putaway, transfers, cycle counts and an item locator.',
    metrics: [
      { value: '12+', label: 'modules & views' },
      { value: '55', label: 'stores served' },
      { value: 'Billz', label: 'POS/ERP integration' },
    ],
    stack: ['React', 'TypeScript', 'NestJS', 'Express', 'Prisma', 'PostgreSQL'],
  },
  {
    id: 'elearning',
    title: 'Online Learning Platform',
    tagline: 'Full-stack e-learning for students, instructors and admins',
    client: 'Full-stack project',
    year: '2025',
    status: 'case study',
    accent: '#a78bfa',
    url: 'localhost:3000',
    link: '',
    code: [
      { label: 'Frontend', href: 'https://github.com/dilshodbek-swe/edu-platform' },
      { label: 'API', href: 'https://github.com/dilshodbek-swe/edu-platform-backend' },
    ],
    description:
      'Drag-and-drop course builder, rich-text lessons, revenue dashboards, Stripe subscriptions with trials and coupons, and Stripe Connect payouts for instructors.',
    metrics: [
      { value: '3', label: 'role-based apps' },
      { value: '4', label: 'languages (i18next)' },
      { value: 'Stripe', label: 'checkout & payouts' },
    ],
    stack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'NestJS', 'MongoDB', 'Stripe', 'Jest'],
  },
]

// Smaller side projects with public code. `id` picks the mock preview shown in the card.
export const projects = [
  {
    id: 'ormo',
    title: 'Ormo Store',
    description: 'Online store for cameras, stabilizers and drones — a minimal, fast e-commerce interface.',
    tags: ['Next.js', 'TypeScript', 'shadcn/ui'],
    accent: '#f97316',
    url: 'ormo-store.vercel.app',
    link: 'https://ormo-store.vercel.app',
    code: [{ label: 'Code', href: 'https://github.com/dilshodbek-swe/ormo' }],
  },
  {
    id: 'twitter-x',
    title: 'Twitter / X Clone',
    description: 'A Twitter/X clone with NextAuth authentication and data stored in MongoDB.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'NextAuth', 'Tailwind'],
    accent: '#1d9bf0',
    url: 'twitter-x-two.vercel.app',
    link: 'https://twitter-x-two.vercel.app',
    code: [{ label: 'Code', href: 'https://github.com/dilshodbek-swe/twitter-x' }],
  },
]

export default projects
