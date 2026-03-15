import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion, MotionConfig, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { ArrowRight, Award, Brain, GraduationCap, Languages, MapPin, Rocket, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import BlurImage from '@/components/common/BlurImage'
import { summary, languages } from '@/data/experience'

const LEVEL = { native: 100, fluent: 85, beginner: 25 }

const fadeUp = {
	hidden: { opacity: 0, y: 24 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	}),
}

const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } }

/* ------------------------------------------------------------- portrait -- */

/** Photo card that tilts toward the cursor, with a rotating gradient frame. */
const Portrait = () => {
	const ref = useRef(null)
	const x = useMotionValue(0.5)
	const y = useMotionValue(0.5)
	const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 200, damping: 20 })
	const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 })

	const handleMove = (e) => {
		const r = ref.current.getBoundingClientRect()
		x.set((e.clientX - r.left) / r.width)
		y.set((e.clientY - r.top) / r.height)
	}
	const reset = () => {
		x.set(0.5)
		y.set(0.5)
	}

	return (
		<motion.div
			variants={fadeUp}
			initial='hidden'
			animate='show'
			className='mx-auto w-full max-w-[19rem] [perspective:1000px]'
		>
			<motion.div
				ref={ref}
				onMouseMove={handleMove}
				onMouseLeave={reset}
				style={{ rotateX, rotateY }}
				className='relative rounded-3xl p-px [transform-style:preserve-3d]'
			>
				{/* rotating frame */}
				<div className='absolute inset-0 overflow-hidden rounded-3xl'>
					<div className='absolute inset-[-50%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#38bdf8_80deg,transparent_160deg,#34d399_260deg,transparent_360deg)]' />
				</div>

				<div className='relative overflow-hidden rounded-[23px] bg-neutral-950'>
					<BlurImage
						src='/profile_pic.png'
						blurhash='LAB._mEN5SkC-TNdofWX0hay}=WC'
						alt='Dilshodbek Gulomov'
						className='aspect-[4/5] w-full'
						imgClassName='grayscale-[35%] transition-[filter] duration-500 hover:grayscale-0'
					/>
					<div className='pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent' />

					{/* id-card label */}
					<div className='absolute inset-x-0 bottom-0 p-4 font-mono' style={{ transform: 'translateZ(40px)' }}>
						<p className='text-[10px] uppercase tracking-[0.2em] text-sky-300'>{summary.role}</p>
						<p className='mt-1 text-lg font-bold text-white'>Dilshodbek Gulomov</p>
						<p className='mt-1 inline-flex items-center gap-1 text-[11px] text-neutral-400'>
							<MapPin className='size-3' />
							{summary.location}
						</p>
					</div>
				</div>

				{/* floating badges */}
				<span
					className='absolute -right-4 top-6 rounded-full border border-white/10 bg-neutral-950/90 px-3 py-1 font-mono text-[11px] text-emerald-300 shadow-lg backdrop-blur'
					style={{ transform: 'translateZ(60px)' }}
				>
					MSc @ ELTE
				</span>
				<span
					className='absolute -left-4 top-1/2 rounded-full border border-white/10 bg-neutral-950/90 px-3 py-1 font-mono text-[11px] text-sky-300 shadow-lg backdrop-blur'
					style={{ transform: 'translateZ(60px)' }}
				>
					React · TS
				</span>
			</motion.div>
		</motion.div>
	)
}

/* --------------------------------------------------------------- header -- */

const Intro = () => (
	<div>
		<motion.p variants={fadeUp} initial='hidden' animate='show' className='font-mono text-xs text-neutral-500 sm:text-sm'>
			<span className='text-emerald-400'>~/about</span>
			<span className='text-neutral-600'> $ </span>
			<span className='text-neutral-300'>
				<Typewriter words={['whoami']} typeSpeed={80} cursor cursorStyle='▌' />
			</span>
		</motion.p>

		<motion.h1
			variants={fadeUp}
			initial='hidden'
			animate='show'
			custom={1}
			className='bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text py-6 text-5xl font-bold text-transparent sm:text-7xl'
		>
			About Me.
		</motion.h1>

		<motion.p variants={fadeUp} initial='hidden' animate='show' custom={2} className='text-xl leading-relaxed text-neutral-300'>
			I&apos;m <span className='text-white'>Dilshodbek Gulomov</span> — a developer who loves building{' '}
			<span className='bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent'>
				impactful, intelligent digital products
			</span>
			, right at the intersection of software engineering and AI.
		</motion.p>

		<motion.p variants={fadeUp} initial='hidden' animate='show' custom={3} className='mt-4 text-lg leading-relaxed text-neutral-500'>
			{summary.text}
		</motion.p>

		<motion.div variants={fadeUp} initial='hidden' animate='show' custom={4} className='mt-8 flex flex-wrap gap-3'>
			<Link
				to='/experience'
				className='group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black no-underline transition-transform duration-300 hover:scale-[1.03]'
			>
				See my journey
				<ArrowRight className='size-4 transition-transform duration-300 group-hover:translate-x-1' />
			</Link>
			<Link
				to='/contact'
				className='inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-neutral-200 no-underline transition-colors hover:border-white/30 hover:bg-white/[0.04]'
			>
				Say hello
			</Link>
		</motion.div>
	</div>
)

/* ---------------------------------------------------------- readme story -- */

const STORY = [
	{
		heading: 'what_i_do',
		body: 'Hands-on full-stack development, particularly with React, Next.js, Node.js and Python. I enjoy solving complex problems with clean, scalable code — and turning them into interfaces people actually like using.',
	},
	{
		heading: 'right_now',
		body: "I'm pursuing my Master's in Computer Science at ELTE University in Budapest as a Stipendium Hungaricum Scholar, while applying what I learn to real-world client work.",
	},
	{
		heading: 'exploring',
		body: 'Going deep on AI: structuring machine learning projects, deep learning architectures and frameworks like PyTorch. It is sharpening my analytical mindset, system design and product thinking as the AI landscape keeps evolving.',
	},
	{
		heading: 'goal',
		body: 'Work on challenging projects, learn from experienced mentors, and make meaningful contributions to the tech community as a versatile engineer.',
	},
]

const Readme = () => (
	<motion.div
		variants={fadeUp}
		{...inView}
		className='relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/80 backdrop-blur-xl'
	>
		<div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent' />
		<div className='flex items-center gap-2 border-b border-white/[0.06] px-4 py-3'>
			<span className='size-3 rounded-full bg-[#ff5f57]' />
			<span className='size-3 rounded-full bg-[#febc2e]' />
			<span className='size-3 rounded-full bg-[#28c840]' />
			<span className='ml-3 font-mono text-xs text-neutral-500'>README.md</span>
		</div>

		<div className='grid gap-px bg-white/[0.04] sm:grid-cols-2'>
			{STORY.map((s, i) => (
				<motion.div key={s.heading} variants={fadeUp} {...inView} custom={i} className='group bg-neutral-950 p-6 sm:p-8'>
					<p className='font-mono text-sm'>
						<span className='text-neutral-600'>## </span>
						<span className='text-sky-300 transition-colors group-hover:text-emerald-300'>{s.heading}</span>
					</p>
					<p className='mt-3 leading-relaxed text-neutral-400'>{s.body}</p>
				</motion.div>
			))}
		</div>
	</motion.div>
)

/* ------------------------------------------------------------ bento grid -- */

const Tile = ({ icon, label, className, children, i = 0 }) => {
	const Icon = icon
	return (
	<motion.div
		variants={fadeUp}
		{...inView}
		custom={i}
		className={cn(
			'group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]',
			className,
		)}
	>
		<div className='pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-sky-500/0 blur-2xl transition-colors duration-500 group-hover:bg-sky-500/15' />
		<p className='relative mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500'>
			<Icon className='size-3.5 text-sky-400' />
			{label}
		</p>
		<div className='relative'>{children}</div>
	</motion.div>
	)
}

const Facts = () => (
	<div className='grid gap-4 md:grid-cols-6'>
		<Tile icon={GraduationCap} label='education' className='md:col-span-4' i={0}>
			<div className='space-y-4'>
				<div className='flex flex-wrap items-baseline justify-between gap-2'>
					<div>
						<p className='font-semibold text-neutral-100'>MSc in Computer Science</p>
						<p className='text-sm text-neutral-500'>Eötvös Loránd University (ELTE) · Budapest</p>
					</div>
					<span className='font-mono text-xs text-neutral-500'>2025 – 2028</span>
				</div>
				<div className='h-px bg-white/[0.06]' />
				<div className='flex flex-wrap items-baseline justify-between gap-2'>
					<div>
						<p className='font-semibold text-neutral-100'>BSc in Electrical &amp; Computer Engineering</p>
						<p className='text-sm text-neutral-500'>Ajou University in Tashkent</p>
					</div>
					<span className='font-mono text-xs text-neutral-500'>2021 – 2025</span>
				</div>
			</div>
		</Tile>

		<Tile icon={Award} label='honours' className='md:col-span-2' i={1}>
			<p className='bg-gradient-to-b from-white to-neutral-500 bg-clip-text text-5xl font-bold text-transparent'>4.21</p>
			<p className='font-mono text-xs text-neutral-500'>/ 4.5 GPA · top 5 of faculty</p>
			<p className='mt-3 text-sm text-amber-200/90'>Rector&apos;s Gold Medal</p>
		</Tile>

		<Tile icon={Users} label='community' className='md:col-span-2' i={2}>
			<p className='font-semibold text-neutral-100'>GDSC Team Lead</p>
			<p className='mt-1 text-sm leading-relaxed text-neutral-500'>
				Led a Google-backed community of <span className='text-sky-300'>200+</span> students and ran 8 hackathons &amp;
				workshops for <span className='text-sky-300'>1,100</span> participants.
			</p>
		</Tile>

		<Tile icon={Languages} label='languages' className='md:col-span-2' i={3}>
			<ul className='space-y-3'>
				{languages.map((l) => (
					<li key={l.name}>
						<div className='mb-1 flex justify-between text-sm'>
							<span className='text-neutral-200'>{l.name}</span>
							<span className='font-mono text-xs text-neutral-500'>{l.level}</span>
						</div>
						<div className='h-1 overflow-hidden rounded-full bg-white/[0.06]'>
							<motion.div
								initial={{ width: 0 }}
								whileInView={{ width: `${LEVEL[l.level] ?? 50}%` }}
								viewport={{ once: true }}
								transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
								className='h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400'
							/>
						</div>
					</li>
				))}
			</ul>
		</Tile>

		<Tile icon={Brain} label='exploring' className='md:col-span-2' i={4}>
			<div className='flex flex-wrap gap-1.5'>
				{['Machine Learning', 'Deep Learning', 'PyTorch', 'Python', 'System Design'].map((t) => (
					<span key={t} className='rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-neutral-400'>
						{t}
					</span>
				))}
			</div>
		</Tile>

		<Tile icon={Rocket} label='currently' className='md:col-span-6' i={5}>
			<div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
				<p className='text-lg text-neutral-300'>
					Freelancing as a frontend developer — building e-commerce and warehouse tools for a{' '}
					<span className='text-white'>55-store</span> fashion retailer.
				</p>
				<span className='inline-flex shrink-0 items-center gap-2 font-mono text-xs text-emerald-300'>
					<span className='relative flex size-2'>
						<span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
						<span className='relative inline-flex size-2 rounded-full bg-emerald-400' />
					</span>
					{summary.availability}
				</span>
			</div>
		</Tile>
	</div>
)

/* ----------------------------------------------------------------- page -- */

const SectionLabel = ({ children }) => (
	<p className='mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600'>
		<span className='text-sky-400'>#</span> {children}
	</p>
)

const About = () => (
	<MotionConfig reducedMotion='user'>
		<section className='relative w-full overflow-hidden bg-black px-4 py-16 sm:px-8 sm:py-24'>
			<div className='absolute inset-0 [background-image:radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]' />
			<div className='pointer-events-none absolute left-1/4 top-20 size-96 rounded-full bg-sky-500/[0.06] blur-3xl' />

			<div className='relative z-10 mx-auto max-w-6xl'>
				<div className='grid items-center gap-14 lg:grid-cols-[19rem_1fr] lg:gap-20'>
					<Portrait />
					<Intro />
				</div>

				<div className='mt-24'>
					<SectionLabel>the story so far</SectionLabel>
					<Readme />
				</div>

				<div className='mt-20'>
					<SectionLabel>quick facts</SectionLabel>
					<Facts />
				</div>
			</div>
		</section>
	</MotionConfig>
)

export default About
