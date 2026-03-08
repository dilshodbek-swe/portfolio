// Skill icons, their spotlight colours and the piano note each one plays.
// The three arrays are matched by index.
import {
	FaReact,
	FaHtml5,
	FaCss3Alt,
	FaJs,
	FaPython,
	FaFigma,
	FaNodeJs,
  FaDocker
} from 'react-icons/fa'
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
  SiMongodb    
} from 'react-icons/si'
import { RiTailwindCssFill } from 'react-icons/ri'
import { BiLogoPostgresql } from 'react-icons/bi'

export const skillColors = [
	[138, 43, 226], // Purple
	[147, 112, 219], // Light Purple
	[186, 85, 211], // Medium Purple
	[153, 50, 204], // Dark Purple
	[218, 112, 214], // Orchid
	[221, 160, 221], // Plum
	[216, 191, 216], // Thistle
	[0, 105, 148],   // MySQL - Deep Blue
	[56, 189, 248], // Tailwind-like Sky Blue
	[70, 130, 180], // Postgresql
	[30, 41, 59], //Next.js - Slate Blue
	[255, 0, 128], // Framer Motion - Vibrant Pink
	[0, 199, 255], // Figma - Vivid Cyan/Blue
	[104, 160, 99], // Node.js - Medium Green
	[51, 51, 51], // Express.js - Dark Gray
	[255, 136, 0], // Postman - Bright Orange
	[242, 101, 34], // Java - Logo Orange
	[0, 201, 167], //React Native - Bright Teal
	[255, 166, 17], // Firebase - Dark Tangerine
	[240, 81, 51], // Swift - Vivid Orange
	[36, 150, 237], // Docker - Blue
	[42, 197, 166], // FastAPI - Teal Green
	[0, 173, 216], // Go - Brand Blue
]

export const skillIcons = [
    <FaHtml5 key='html' className='text-white text-xl' />,
	<FaCss3Alt key='css' className='text-white text-xl' />,
	<FaJs key='js' className='text-white text-xl' />,
	<SiTypescript key='ts' className='text-white text-xl' />,
	<RiTailwindCssFill key='TailwindCss' className='text-white text-xl' />,
	<FaReact key='react' className='text-white text-xl' />,
	<SiNextdotjs key='Next.js' className='text-white text-xl' />,
	<FaNodeJs key='Nodejs' className='text-white text-xl' />,
	<SiExpress key='Expressjs' className='text-white text-xl' size={35} />,
	<SiNestjs  key='Nestjs' className='text-white text-xl' size={35} />,
	<FaPython key='Python' className='text-white text-xl' size={35} />,
	<SiPytorch  key='PyTorch' className='text-white text-xl' size={35} />,
	<SiFlask key='Flask' className='text-white text-xl' size={35} />,
	<SiNumpy  key='Numpy' className='text-white text-xl' size={35} />,
	<SiPandas  key='Pandas' className='text-white text-xl' size={35} />,
	<SiScikitlearn  key='Scikitlearn' className='text-white text-xl' size={35} />,
	<SiJest   key='Jest' className='text-white text-xl' size={35} />,
	<FaDocker key='Docker' className='text-white text-xl' size={35} />,
	<SiPostman key='Postman' className='text-white text-xl' size={35} />,
	<SiFirebase key='Firebase' className='text-white text-xl' size={35} />,
	<BiLogoPostgresql key='Postgresql' className='text-white text-xl' size={35} />,
	<SiMongodb    key='Mongodb' className='text-white text-xl' size={35} />,
	<FaFigma key='Figma' className='text-white text-xl' />,
]

export const skillSounds = [
	'/e6-piano.mp3',
	'/d6-piano.mp3',
	'/b6-piano.mp3',
	'/g6-piano.mp3',
	'/f6-piano.mp3',
	'/a6-piano.mp3',
	'/c6-piano.mp3',
	'/d6-piano.mp3',
	'/e6-piano.mp3',
	'/a6-piano.mp3',
	'/c6-piano.mp3',
	'/g6-piano.mp3',
	'/f6-piano.mp3',
	'/a6-piano.mp3',
	'/f6-piano.mp3',
	'/g6-piano.mp3',
	'/b6-piano.mp3',
	'/e6-piano.mp3',
	'/d6-piano.mp3',
	'/b6-piano.mp3',
	'/g6-piano.mp3',
	'/d6-piano.mp3',
	'/a6-piano.mp3',
]
