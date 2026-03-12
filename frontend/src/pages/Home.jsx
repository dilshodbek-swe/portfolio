import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Typewriter } from 'react-simple-typewriter'
// eslint-disable-next-line no-unused-vars
import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DrawLineText } from '@/components/ui/draw-line-text'
import CodeCard from '@/components/home/CodeCard'
import TechMarquee from '@/components/home/TechMarquee'
import { socials, techStack } from '@/data/socials'
import { summary } from '@/data/experience'

const ROLES = [
	'Crafting Pixel-Perfect React Interfaces',
	'Shipping TypeScript End to End',
	'Building Admin Tools & NestJS APIs',
	'Turning Figma into Living UI',
	'Scaling E-commerce for 55 Stores',
]

const fadeUp = {
	hidden: { opacity: 0, y: 24 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: 0.15 + i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	}),
}

/** Dot grid that lights up around the cursor (positions come from CSS vars). */
const SpotlightGrid = () => (
	<>
		<div
			className={cn(
				'absolute inset-0',
				'[background-size:20px_20px]',
				'[background-image:radial-gradient(#404040_1px,transparent_1px)]',
			)}
		/>
		{/* brighter dots, only visible near the cursor */}
		<div
			className='absolute inset-0 [background-image:radial-gradient(#a3a3a3_1px,transparent_1px)] [background-size:20px_20px]'
			style={{
				maskImage: 'radial-gradient(220px circle at var(--mx, 50%) var(--my, 40%), black, transparent)',
				WebkitMaskImage: 'radial-gradient(220px circle at var(--mx, 50%) var(--my, 40%), black, transparent)',
			}}
		/>
		{/* coloured glow */}
		<div
			className='pointer-events-none absolute inset-0'
			style={{
				background:
					'radial-gradient(600px circle at var(--mx, 50%) var(--my, 40%), rgba(56,189,248,0.07), transparent 60%)',
			}}
		/>
		<div className='pointer-events-none absolute inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black)]' />
	</>
)

const Home = () => {
	const ref = useRef(null)

	const handleMove = (e) => {
		const r = ref.current.getBoundingClientRect()
		ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
		ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
	}

	return (
		<MotionConfig reducedMotion='user'>
			<section
				ref={ref}
				onMouseMove={handleMove}
				className='relative flex min-h-[calc(100vh-4rem)] w-full flex-col overflow-hidden bg-black'
			>
				<SpotlightGrid />

				<div className='relative z-20 mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-4 py-14 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10'>
					{/* ---------- left: intro ---------- */}
					<div className='text-center lg:text-left'>
						<motion.div
							variants={fadeUp}
							initial='hidden'
							animate='show'
							className='inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-neutral-300 backdrop-blur sm:text-xs'
						>
							<span className='inline-flex items-center gap-2 text-emerald-300'>
								<span className='relative flex size-2'>
									<span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
									<span className='relative inline-flex size-2 rounded-full bg-emerald-400' />
								</span>
								{summary.availability}
							</span>
							<span className='text-neutral-700'>|</span>
							<span className='inline-flex items-center gap-1 text-neutral-400'>
								<MapPin className='size-3' />
								{summary.location}
							</span>
						</motion.div>

						<motion.div variants={fadeUp} initial='hidden' animate='show' custom={1} className='mt-8'>
							<span className='block bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl'>
								Hi! I&apos;m
							</span>
							<div className='mt-1 flex justify-center lg:justify-start'>
								<DrawLineText
									fontSize={{ base: 34, sm: 52, md: 60, lg: 44, xl: 58 }}
									strokeWidth={1.5}
									text='Dilshodbek Gulomov'
									color='url(#home-name-gradient)'
								/>
							</div>
							<svg width='0' height='0' className='absolute'>
								<defs>
									<linearGradient id='home-name-gradient' x1='0' x2='0' y1='0' y2='1'>
										<stop stopColor='#e5e5e5' offset='0%' />
										<stop stopColor='#737373' offset='100%' />
									</linearGradient>
								</defs>
							</svg>
						</motion.div>

						<motion.h2
							variants={fadeUp}
							initial='hidden'
							animate='show'
							custom={2}
							className='mt-5 min-h-[3.5rem] text-base text-neutral-400 sm:text-lg lg:text-xl'
						>
							<span className='font-mono text-sm text-neutral-500'>{summary.role} — </span>
							<br className='sm:hidden' />
							<span className='typing-text font-semibold'>
								<Typewriter
									words={ROLES}
									loop={0}
									cursor
									cursorStyle='_'
									typeSpeed={70}
									deleteSpeed={40}
									delaySpeed={1600}
								/>
							</span>
						</motion.h2>

						{/* CTAs */}
						<motion.div
							variants={fadeUp}
							initial='hidden'
							animate='show'
							custom={3}
							className='mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start'
						>
							<Link
								to='/experience'
								className='group inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03] active:scale-95'
							>
								Explore my journey
								<ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
							</Link>
							<Link
								to='/contact'
								className='group relative inline-block rounded-full bg-slate-800 p-px text-sm font-semibold leading-6 text-white no-underline shadow-2xl shadow-zinc-900'
							>
								<span className='absolute inset-0 overflow-hidden rounded-full'>
									<span className='absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
								</span>
								<span className='relative z-10 block rounded-full bg-zinc-950 px-6 py-2 ring-1 ring-white/10'>
									Get in touch
								</span>
								<span className='absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40' />
							</Link>
						</motion.div>

						{/* socials */}
						<motion.ul
							variants={fadeUp}
							initial='hidden'
							animate='show'
							custom={4}
							className='mt-9 flex justify-center gap-3 lg:justify-start'
						>
							{socials.map((social) => {
								const Icon = social.icon
								return (
									<li key={social.label}>
										<a
											href={social.href}
											target='_blank'
											rel='noopener noreferrer'
											aria-label={social.label}
											title={social.label}
											className={cn('icon-circle transition-colors', social.hover)}
										>
											<Icon />
										</a>
									</li>
								)
							})}
						</motion.ul>
					</div>

					{/* ---------- right: code window ---------- */}
					<div className='mx-auto w-full max-w-md lg:max-w-none'>
						<CodeCard />
					</div>
				</div>

				<TechMarquee items={techStack} className='relative z-20' />
			</section>
		</MotionConfig>
	)
}

export default Home
