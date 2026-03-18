import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { MapPin, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import StatCounter from '@/components/experience/StatCounter'
import TimelineEntry, { RAIL_X } from '@/components/experience/TimelineEntry'
import SectionHeading from '@/components/experience/SectionHeading'
import EducationSection from '@/components/experience/EducationSection'
import CommunitySection from '@/components/experience/CommunitySection'
import { summary, stats, work, languages } from '@/data/experience'

const fadeUp = {
	hidden: { opacity: 0, y: 24 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
	}),
}

/* ----------------------------------------------------------- sections -- */

const SECTIONS = [
	{ id: 'work', index: '01', label: 'Professional experience', accent: '#34d399' },
	{ id: 'education', index: '02', label: 'Education', accent: '#38bdf8' },
	{ id: 'community', index: '03', label: 'Community & leadership', accent: '#FBBC04' },
]

const Header = () => (
	<header className='relative z-10 mx-auto max-w-5xl'>
		<motion.p
			variants={fadeUp}
			initial='hidden'
			animate='show'
			className='font-mono text-xs text-neutral-500 sm:text-sm'
		>
			<span className='text-emerald-400'>~/career</span>
			<span className='text-neutral-600'> $ </span>
			<span className='text-neutral-300'>
				<Typewriter words={['git log --graph --decorate --all']} typeSpeed={45} cursor cursorStyle='▌' />
			</span>
		</motion.p>

		<motion.h1
			variants={fadeUp}
			initial='hidden'
			animate='show'
			custom={1}
			className='bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text py-6 text-5xl font-bold text-transparent sm:text-7xl'
		>
			Experience.
		</motion.h1>

		<motion.p
			variants={fadeUp}
			initial='hidden'
			animate='show'
			custom={2}
			className='max-w-2xl text-lg leading-relaxed text-neutral-400'
		>
			{summary.text}
		</motion.p>

		<motion.div
			variants={fadeUp}
			initial='hidden'
			animate='show'
			custom={3}
			className='mt-6 flex flex-wrap gap-2 font-mono text-xs'
		>
			<span className='inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-neutral-300'>
				<MapPin className='size-3.5 text-neutral-500' />
				{summary.location}
			</span>
			<span className='inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-emerald-300'>
				<span className='relative flex size-2'>
					<span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
					<span className='relative inline-flex size-2 rounded-full bg-emerald-400' />
				</span>
				{summary.availability}
			</span>
		</motion.div>

		<div className='mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'>
			{stats.map((stat, i) => (
				<motion.div
					key={stat.label}
					variants={fadeUp}
					initial='hidden'
					whileInView='show'
					viewport={{ once: true }}
					custom={i}
					className={cn(i === stats.length - 1 && 'col-span-2 sm:col-span-1')}
				>
					<StatCounter {...stat} />
				</motion.div>
			))}
		</div>

		{/* jump links to the three sections */}
		<nav className='mt-10 flex flex-wrap gap-2 font-mono text-xs'>
			{SECTIONS.map((sec) => (
				<a
					key={sec.id}
					href={`#${sec.id}`}
					className='group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-neutral-400 no-underline transition-colors hover:border-white/25 hover:text-white'
				>
					<span className='size-2 rounded-full' style={{ background: sec.accent }} />
					<span className='text-neutral-600'>{sec.index}</span> {sec.label}
				</a>
			))}
		</nav>
	</header>
)

const Timeline = () => {
	const ref = useRef(null)
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
	const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

	return (
		<ol ref={ref} className='relative z-10 mx-auto mt-12 max-w-5xl'>
			{/* main rail + scroll progress */}
			<div
				className='absolute top-0 w-0.5 rounded-full bg-neutral-800'
				style={{ left: RAIL_X - 1, bottom: 19 }}
				aria-hidden='true'
			>
				<motion.div
					className='h-full w-full origin-top rounded-full bg-gradient-to-b from-emerald-400 via-sky-400 to-violet-400 shadow-[0_0_12px_rgba(56,189,248,0.5)]'
					style={{ scaleY: progress }}
				/>
			</div>

			{work.map((entry) => (
				<TimelineEntry key={entry.id} entry={entry} />
			))}

			{/* root commit */}
			<li className='relative flex items-center gap-3 sm:gap-5'>
				<div className='relative h-6 w-12 shrink-0 sm:w-14' aria-hidden='true'>
					<span
						className='absolute top-1/2 block size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-neutral-600 bg-black'
						style={{ left: RAIL_X }}
					/>
				</div>
				<p className='font-mono text-xs text-neutral-600'>
					<span className='text-amber-300/50'>0000000</span> (root) git init — hello, world
				</p>
			</li>
		</ol>
	)
}

const terminalLine = {
	hidden: { opacity: 0, x: -8 },
	show: (i) => ({ opacity: 1, x: 0, transition: { delay: 0.3 + i * 0.5, duration: 0.3 } }),
}

const NextRole = () => (
	<section className='relative z-10 mx-auto mt-24 max-w-3xl'>
		<motion.div
			initial='hidden'
			whileInView='show'
			viewport={{ once: true, margin: '-60px' }}
			className='overflow-hidden rounded-xl border border-neutral-800 bg-black/60 backdrop-blur-sm'
		>
			{/* window chrome */}
			<div className='flex items-center gap-2 border-b border-neutral-800 px-4 py-3'>
				<span className='size-3 rounded-full bg-neutral-700' />
				<span className='size-3 rounded-full bg-neutral-700' />
				<span className='size-3 rounded-full bg-neutral-700' />
				<span className='ml-3 font-mono text-xs text-neutral-500'>zsh — career</span>
			</div>

			<div className='space-y-2 p-5 font-mono text-sm sm:p-6'>
				<motion.p variants={terminalLine} custom={0}>
					<span className='text-emerald-400'>~/career</span>
					<span className='text-neutral-600'> $ </span>
					<span className='text-neutral-200'>git checkout -b next-role</span>
				</motion.p>
				<motion.p variants={terminalLine} custom={1} className='text-neutral-500'>
					Switched to a new branch &apos;<span className='text-sky-300'>next-role</span>&apos;
				</motion.p>
				<motion.p variants={terminalLine} custom={2} className='text-neutral-600'>
					{'// speaks: '}
					{languages.map((l, i) => (
						<span key={l.name}>
							<span className='text-neutral-400'>{l.name}</span> ({l.level})
							{i < languages.length - 1 && ' · '}
						</span>
					))}
				</motion.p>

				<motion.div variants={terminalLine} custom={3} className='pt-4'>
					<Link
						to='/contact'
						className='group relative inline-block rounded-full bg-slate-800 p-px text-sm font-semibold leading-6 text-white no-underline shadow-2xl shadow-zinc-900'
					>
						<span className='absolute inset-0 overflow-hidden rounded-full'>
							<span className='absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
						</span>
						<span className='relative z-10 flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-2 ring-1 ring-white/10'>
							Let&apos;s build the next commit together
							<ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
						</span>
						<span className='absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40' />
					</Link>
				</motion.div>
			</div>
		</motion.div>
	</section>
)

/* --------------------------------------------------------------- page -- */

const Experience = () => (
	<MotionConfig reducedMotion='user'>
		<main className='relative min-h-screen w-full overflow-hidden bg-black px-4 py-16 sm:px-8 sm:py-24'>
			{/* Dot background + radial mask (shared site style) */}
			<div
				className={cn(
					'absolute inset-0',
					'[background-size:20px_20px]',
					'[background-image:radial-gradient(#404040_1px,transparent_1px)]',
				)}
			/>
			<div className='pointer-events-none absolute inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]' />

			<Header />

			<section id='work' className='mt-28 scroll-mt-24'>
				<SectionHeading
					index='01'
					kicker='work'
					accent='#34d399'
					title='Professional experience'
					description='Where I ship production code for real clients and teams.'
				/>
				<Timeline />
			</section>

			<section id='education' className='mt-20 scroll-mt-24'>
				<SectionHeading
					index='02'
					kicker='study'
					accent='#38bdf8'
					title='Education'
					description='The academic foundation behind the code.'
				/>
				<EducationSection />
			</section>

			<section id='community' className='mt-28 scroll-mt-24'>
				<SectionHeading
					index='03'
					kicker='leadership'
					accent='#FBBC04'
					title='Community & leadership'
					description='Building a developer community, not just software.'
				/>
				<CommunitySection />
			</section>

			<NextRole />
		</main>
	</MotionConfig>
)

export default Experience
