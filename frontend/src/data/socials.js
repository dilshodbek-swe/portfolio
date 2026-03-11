import { FaGithub, FaInstagram, FaLinkedin, FaTelegram } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

// Social profiles. `hover` is the brand colour shown on hover.
export const socials = [
  { label: 'GitHub', href: 'https://github.com/dilshodbek-swe', icon: FaGithub, hover: 'hover:text-white' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dilshodbek-gulomov/', icon: FaLinkedin, hover: 'hover:text-blue-500' },
  { label: 'Telegram', href: 'https://t.me/Built_by_Dilshod', icon: FaTelegram, hover: 'hover:text-sky-400' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/dilshod-swe/', icon: SiLeetcode, hover: 'hover:text-yellow-500' },
  { label: 'Instagram', href: 'https://www.instagram.com/dilshodbek_gulomov/', icon: FaInstagram, hover: 'hover:text-pink-500' },
]

// Shown in the scrolling ticker on the home page (from the CV skills section).
export const techStack = [
  'React',
  'TypeScript',
  'Next.js',
  'NestJS',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Prisma',
  'MongoDB',
  'Redux Toolkit',
  'Zustand',
  'Tailwind CSS',
  'Jest',
  'React Testing Library',
  'Figma',
  'Git',
]
