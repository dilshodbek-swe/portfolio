// Skills shown on the /skills page.
// `color` is the brand colour used for the hover glow, `note` the piano note it plays.
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaPython, FaFigma, FaNodeJs, FaDocker } from 'react-icons/fa'
import {
	SiTypescript,
	SiNextdotjs,
	SiExpress,
	SiPostman,
	SiFirebase,
	SiFlask,
	SiPytorch,
	SiNumpy,
	SiPandas,
	SiScikitlearn,
	SiNestjs,
	SiJest,
	SiMongodb,
} from 'react-icons/si'
import { RiTailwindCssFill } from 'react-icons/ri'
import { BiLogoPostgresql } from 'react-icons/bi'

export const categories = [
	{ id: 'all', label: 'All' },
	{ id: 'frontend', label: 'Frontend' },
	{ id: 'backend', label: 'Backend' },
	{ id: 'ai', label: 'AI / ML' },
	{ id: 'tools', label: 'Tools' },
]

export const skills = [
	{ name: 'HTML', icon: FaHtml5, color: '#e34f26', note: 'e6', category: 'frontend' },
	{ name: 'CSS', icon: FaCss3Alt, color: '#2965f1', note: 'd6', category: 'frontend' },
	{ name: 'JavaScript', icon: FaJs, color: '#f7df1e', note: 'b6', category: 'frontend' },
	{ name: 'TypeScript', icon: SiTypescript, color: '#3178c6', note: 'g6', category: 'frontend' },
	{ name: 'Tailwind', icon: RiTailwindCssFill, color: '#38bdf8', note: 'f6', category: 'frontend' },
	{ name: 'React', icon: FaReact, color: '#61dafb', note: 'a6', category: 'frontend' },
	{ name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', note: 'c6', category: 'frontend' },
	{ name: 'Node.js', icon: FaNodeJs, color: '#5fa04e', note: 'd6', category: 'backend' },
	{ name: 'Express', icon: SiExpress, color: '#d4d4d4', note: 'e6', category: 'backend' },
	{ name: 'NestJS', icon: SiNestjs, color: '#e0234e', note: 'a6', category: 'backend' },
	{ name: 'Python', icon: FaPython, color: '#4b8bbe', note: 'c6', category: 'ai' },
	{ name: 'PyTorch', icon: SiPytorch, color: '#ee4c2c', note: 'g6', category: 'ai' },
	{ name: 'Flask', icon: SiFlask, color: '#e5e5e5', note: 'f6', category: 'backend' },
	{ name: 'NumPy', icon: SiNumpy, color: '#4dabcf', note: 'a6', category: 'ai' },
	{ name: 'Pandas', icon: SiPandas, color: '#a78bfa', note: 'f6', category: 'ai' },
	{ name: 'scikit-learn', icon: SiScikitlearn, color: '#f7931e', note: 'g6', category: 'ai' },
	{ name: 'Jest', icon: SiJest, color: '#e5484d', note: 'b6', category: 'tools' },
	{ name: 'Docker', icon: FaDocker, color: '#2496ed', note: 'e6', category: 'tools' },
	{ name: 'Postman', icon: SiPostman, color: '#ff6c37', note: 'd6', category: 'tools' },
	{ name: 'Firebase', icon: SiFirebase, color: '#ffca28', note: 'b6', category: 'backend' },
	{ name: 'PostgreSQL', icon: BiLogoPostgresql, color: '#6b8cff', note: 'g6', category: 'backend' },
	{ name: 'MongoDB', icon: SiMongodb, color: '#47a248', note: 'd6', category: 'backend' },
	{ name: 'Figma', icon: FaFigma, color: '#a259ff', note: 'a6', category: 'tools' },
]

// Piano keys shown at the bottom of the page (files live in /public).
export const whiteKeys = ['c6', 'd6', 'e6', 'f6', 'g6', 'a6', 'b6']
export const blackKeys = [{ note: 'd_6', after: 'd6' }]

export const noteSrc = (note) => `/${note}-piano.mp3`
export const noteLabel = (note) => note.replace('_', '#').toUpperCase()
