import React, { useRef } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { ArrowUpRight, Globe, Lock } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { cn } from '@/lib/utils'
import { featured, projects } from '@/data/projects'

const fadeUp = {
	hidden: { opacity: 0, y: 28 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: 0.1 + i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
	}),
}
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-80px' } }

const STATUS = {
	live: 'text-emerald-300 bg-emerald-400/10 ring-emerald-400/30',
	building: 'text-amber-300 bg-amber-400/10 ring-amber-400/30',
	shipped: 'text-sky-300 bg-sky-400/10 ring-sky-400/30',
	'case study': 'text-violet-300 bg-violet-400/10 ring-violet-400/30',
}

/* ------------------------------------------------- mock app previews -- */
// Abstract UI sketches, tinted with each project's accent colour.

const Bar = ({ w = '100%', h = 6, o = 0.12, c = '#fff', className }) => (
	<span className={cn('block rounded-full', className)} style={{ width: w, height: h, background: c, opacity: o }} />
)

const ShopPreview = ({ c }) => (
	<div className='grid h-full grid-cols-[4.5rem_1fr] gap-3'>
		<div className='space-y-2 pt-1'>
			{[70, 90, 55, 80, 60].map((w, i) => (
				<Bar key={i} w={`${w}%`} o={i === 1 ? 0.9 : 0.15} c={i === 1 ? c : '#fff'} />
			))}
		</div>
		<div className='grid grid-cols-3 gap-2'>
			{Array.from({ length: 6 }).map((_, i) => (
				<div key={i} className='rounded-lg bg-white/[0.04] p-1.5 ring-1 ring-white/[0.06]'>
					<div className='relative mb-1.5 aspect-[4/3] rounded-md' style={{ background: `linear-gradient(135deg, ${c}${i % 2 ? '33' : '1f'}, transparent)` }}>
						{i % 3 === 0 && (
							<span className='absolute left-1 top-1 rounded px-1 font-mono text-[7px] text-black' style={{ background: c }}>
								-{20 + i * 10}%
							</span>
						)}
					</div>
					<Bar w='80%' h={4} />
					<Bar w='45%' h={4} o={0.6} c={c} className='mt-1' />
				</div>
			))}
		</div>
	</div>
)

const WmsPreview = ({ c }) => (
	<div className='flex h-full flex-col gap-2'>
		<div className='grid grid-cols-3 gap-2'>
			{['PO', 'Receipt', 'Transfer'].map((t, i) => (
				<div key={t} className='rounded-lg bg-white/[0.04] p-2 ring-1 ring-white/[0.06]'>
					<p className='font-mono text-[8px] text-neutral-500'>{t}</p>
					<p className='font-mono text-sm font-bold' style={{ color: i === 0 ? c : '#e5e5e5' }}>
						{[128, 64, 37][i]}
					</p>
				</div>
			))}
		</div>
		<div className='flex-1 space-y-1.5 rounded-lg bg-white/[0.03] p-2 ring-1 ring-white/[0.06]'>
			{[0, 1, 2, 3, 4].map((r) => (
				<div key={r} className='grid grid-cols-[1fr_2fr_1fr_auto] items-center gap-2'>
					<Bar h={5} o={0.2} />
					<Bar h={5} w={`${60 + r * 8}%`} />
					<Bar h={5} w='70%' o={0.12} />
					<span className='size-1.5 rounded-full' style={{ background: r === 2 ? '#fbbf24' : c }} />
				</div>
			))}
		</div>
	</div>
)

const LearnPreview = ({ c }) => (
	<div className='grid h-full grid-cols-[1fr_1.2fr] gap-3'>
		<div className='space-y-2'>
			{[0, 1, 2].map((i) => (
				<div key={i} className='flex items-center gap-2 rounded-lg bg-white/[0.04] p-1.5 ring-1 ring-white/[0.06]'>
					<span className='size-6 shrink-0 rounded-md' style={{ background: `${c}${i === 0 ? '66' : '26'}` }} />
					<div className='flex-1 space-y-1'>
						<Bar w='85%' h={4} />
						<div className='h-1 overflow-hidden rounded-full bg-white/10'>
							<div className='h-full rounded-full' style={{ width: `${[80, 45, 20][i]}%`, background: c }} />
						</div>
					</div>
				</div>
			))}
		</div>
		<div className='flex flex-col rounded-lg bg-white/[0.03] p-2 ring-1 ring-white/[0.06]'>
			<p className='font-mono text-[8px] text-neutral-500'>revenue</p>
			<div className='mt-auto flex h-20 items-end gap-1'>
				{[30, 45, 38, 60, 52, 75, 68, 90].map((h, i) => (
					<span key={i} className='flex-1 rounded-t' style={{ height: `${h}%`, background: c, opacity: 0.25 + i * 0.09 }} />
				))}
			</div>
		</div>
	</div>
)

const OrmoPreview = ({ c }) => (
	<div className='flex h-full flex-col gap-2'>
		<div className='flex items-center justify-between'>
			<Bar w='22%' h={6} o={0.9} c={c} />
			<div className='flex gap-1.5'>
				{[0, 1, 2].map((i) => (
					<Bar key={i} w='1.5rem' h={4} />
				))}
			</div>
		</div>
		<div className='relative flex h-14 items-center overflow-hidden rounded-lg px-3' style={{ background: `linear-gradient(110deg, ${c}40, transparent 70%)` }}>
			<div className='space-y-1'>
				<Bar w='5rem' h={5} o={0.7} />
				<Bar w='3rem' h={4} o={0.3} />
			</div>
			<span className='absolute right-3 size-9 rounded-full border-2' style={{ borderColor: `${c}99` }} />
		</div>
		<div className='grid flex-1 grid-cols-4 gap-1.5'>
			{[0, 1, 2, 3].map((i) => (
				<div key={i} className='rounded-md bg-white/[0.04] p-1 ring-1 ring-white/[0.06]'>
					<div className='mb-1 aspect-square rounded' style={{ background: `${c}${i % 2 ? '1a' : '2e'}` }} />
					<Bar w='70%' h={3} />
					<Bar w='40%' h={3} o={0.7} c={c} className='mt-0.5' />
				</div>
			))}
		</div>
	</div>
)

const TwitterPreview = ({ c }) => (
	<div className='grid h-full grid-cols-[2rem_1fr] gap-3'>
		<div className='space-y-2.5 pt-1'>
			{[0, 1, 2, 3].map((i) => (
				<span key={i} className='block size-3 rounded-full' style={{ background: i === 0 ? c : 'rgba(255,255,255,0.12)' }} />
			))}
		</div>
		<div className='space-y-2'>
			{[0, 1, 2].map((i) => (
				<div key={i} className='flex gap-2 border-b border-white/[0.06] pb-2'>
					<span className='size-5 shrink-0 rounded-full' style={{ background: `${c}${i === 0 ? '80' : '33'}` }} />
					<div className='flex-1 space-y-1'>
						<Bar w='35%' h={4} o={0.4} />
						<Bar w={`${90 - i * 15}%`} h={4} />
						<Bar w={`${60 + i * 10}%`} h={4} />
						<div className='flex gap-3 pt-0.5'>
							{[0, 1, 2].map((j) => (
								<Bar key={j} w='0.75rem' h={3} o={j === 1 && i === 0 ? 0.9 : 0.15} c={j === 1 && i === 0 ? '#f91880' : '#fff'} />
							))}
						</div>
					</div>
				</div>
			))}
		</div>
	</div>
)

const PREVIEWS = {
	ormo: OrmoPreview,
	'twitter-x': TwitterPreview,
	'dilmuss-shop': ShopPreview,
	'dilmuss-wms': WmsPreview,
	elearning: LearnPreview,
}

/* -------------------------------------------------------- featured card -- */

const BrowserMock = ({ project }) => {
	const Preview = PREVIEWS[project.id]
	return (
		<div className='relative overflow-hidden rounded-xl border border-white/10 bg-neutral-950 shadow-2xl shadow-black transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]'>
			<div className='flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2'>
				<span className='size-2 rounded-full bg-[#ff5f57]' />
				<span className='size-2 rounded-full bg-[#febc2e]' />
				<span className='size-2 rounded-full bg-[#28c840]' />
				<span className='mx-auto flex items-center gap-1 rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] text-neutral-500'>
					{project.link ? <Globe className='size-2.5' /> : null}
					{project.url}
				</span>
			</div>
			<div className='aspect-[16/10] p-3 sm:p-4'>{Preview && <Preview c={project.accent} />}</div>
			<div
				className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100'
				style={{ background: `radial-gradient(500px circle at 50% 0%, ${project.accent}1f, transparent 60%)` }}
			/>
		</div>
	)
}

/** Live / code buttons, or a clear "private" badge for client work. */
const ProjectLinks = ({ project, compact }) => (
	<div className='flex flex-wrap items-center gap-2'>
		{project.link && (
			<a
				href={project.link}
				target='_blank'
				rel='noopener noreferrer'
				className={cn(
					'group/btn inline-flex items-center gap-1.5 rounded-full font-semibold text-black no-underline transition-transform duration-300 hover:scale-[1.03]',
					compact ? 'px-3.5 py-1.5 text-xs' : 'px-5 py-2.5 text-sm',
				)}
				style={{ background: project.accent }}
			>
				<span className='relative flex size-1.5'>
					<span className='absolute inline-flex size-full animate-ping rounded-full bg-black/50' />
					<span className='relative inline-flex size-1.5 rounded-full bg-black' />
				</span>
				Live
				<ArrowUpRight className='size-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5' />
			</a>
		)}
		{project.code?.map((c) => (
			<a
				key={c.href}
				href={c.href}
				target='_blank'
				rel='noopener noreferrer'
				className={cn(
					'inline-flex items-center gap-1.5 rounded-full border border-white/15 font-semibold text-neutral-200 no-underline transition-colors hover:border-white/35 hover:bg-white/[0.06]',
					compact ? 'px-3.5 py-1.5 text-xs' : 'px-5 py-2.5 text-sm',
				)}
			>
				<FaGithub className='size-3.5' />
				{c.label}
			</a>
		))}
		{project.private && (
			<span
				title={project.private}
				className={cn(
					'inline-flex items-center gap-1.5 rounded-full border border-dashed border-amber-400/40 bg-amber-400/[0.06] font-mono text-amber-200/90',
					compact ? 'px-3 py-1.5 text-[10px]' : 'px-4 py-2.5 text-xs',
				)}
			>
				<Lock className='size-3.5' />
				{project.private}
			</span>
		)}
	</div>
)

const FeaturedCard = ({ project, index }) => {
	const ref = useRef(null)
	const flip = index % 2 === 1

	const handleMove = (e) => {
		const r = ref.current.getBoundingClientRect()
		ref.current.style.setProperty('--px', `${e.clientX - r.left}px`)
		ref.current.style.setProperty('--py', `${e.clientY - r.top}px`)
	}

	return (
		<motion.article
			ref={ref}
			variants={fadeUp}
			{...inView}
			onMouseMove={handleMove}
			className='group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.015] p-5 sm:p-8'
		>
			{/* cursor spotlight */}
			<div
				className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
				style={{ background: `radial-gradient(420px circle at var(--px) var(--py), ${project.accent}14, transparent 60%)` }}
			/>
			<div className='absolute inset-x-0 top-0 h-px' style={{ background: `linear-gradient(90deg, transparent, ${project.accent}99, transparent)` }} />

			<div className={cn('relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12', flip && 'lg:[&>*:first-child]:order-2')}>
				<BrowserMock project={project} />

				<div>
					<div className='flex flex-wrap items-center gap-3 font-mono text-xs'>
						<span className='text-4xl font-bold text-transparent [-webkit-text-stroke:1px_#404040]'>
							{String(index + 1).padStart(2, '0')}
						</span>
						<span className={cn('rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ring-1', STATUS[project.status])}>
							{project.status}
						</span>
						<span className='text-neutral-600'>{project.year}</span>
					</div>

					<h3 className='mt-4 text-2xl font-bold tracking-tight text-neutral-100 sm:text-3xl'>{project.title}</h3>
					<p className='mt-1 text-sm' style={{ color: project.accent }}>
						{project.tagline}
					</p>
					<p className='mt-1 font-mono text-[11px] text-neutral-600'>{project.client}</p>

					<p className='mt-4 leading-relaxed text-neutral-400'>{project.description}</p>

					<dl className='mt-6 grid grid-cols-3 gap-2'>
						{project.metrics.map((m) => (
							<div key={m.label} className='rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5'>
								<dt className='sr-only'>{m.label}</dt>
								<dd className='text-lg font-bold text-neutral-100 sm:text-xl'>{m.value}</dd>
								<dd className='text-[11px] leading-4 text-neutral-500'>{m.label}</dd>
							</div>
						))}
					</dl>

					<div className='mt-6 flex flex-wrap gap-1.5'>
						{project.stack.map((t) => (
							<span key={t} className='rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-neutral-400'>
								{t}
							</span>
						))}
					</div>

					<div className='mt-7'>
						<ProjectLinks project={project} />
					</div>
				</div>
			</div>
		</motion.article>
	)
}

/* ---------------------------------------------------------- playground -- */

const PlaygroundCard = ({ project, index }) => (
	<motion.article
		variants={fadeUp}
		{...inView}
		custom={index}
		className='group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.015] p-4'
	>
		<div className='absolute inset-x-0 top-0 h-px' style={{ background: `linear-gradient(90deg, transparent, ${project.accent}99, transparent)` }} />
		<BrowserMock project={project} />
		<div className='flex flex-1 flex-col px-1 pt-5'>
			<h3 className='font-semibold text-neutral-100'>{project.title}</h3>
			<p className='mt-1.5 text-sm leading-relaxed text-neutral-500'>{project.description}</p>
			<div className='mt-3 flex flex-wrap gap-x-2 gap-y-1'>
				{project.tags.map((t) => (
					<span key={t} className='font-mono text-[10px] text-neutral-600'>
						#{t.toLowerCase()}
					</span>
				))}
			</div>
			<div className='mt-auto pt-5'>
				<ProjectLinks project={project} compact />
			</div>
		</div>
	</motion.article>
)

const ComingSoonCard = ({ index }) => (
	<motion.div
		variants={fadeUp}
		{...inView}
		custom={index}
		className='relative flex min-h-[22rem] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/15 p-6 text-center'
	>
		<div className='pointer-events-none absolute inset-0 [background-image:repeating-linear-gradient(135deg,transparent_0_14px,rgba(255,255,255,0.025)_14px_15px)]' />
		<motion.span
			animate={{ rotate: 360 }}
			transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
			className='relative grid size-14 place-items-center rounded-full border border-dashed border-sky-400/40 font-mono text-lg text-sky-300'
		>
			{'{ }'}
		</motion.span>
		<p className='relative mt-5 font-semibold text-neutral-200'>Next project</p>
		<p className='relative mt-1 text-sm text-neutral-500'>Still in the oven. Can&apos;t wait to serve it hot!</p>
		<p className='relative mt-4 font-mono text-[11px] text-neutral-600'>
			<span className='text-emerald-400'>$</span> npm run build<span className='animate-pulse'>▌</span>
		</p>
	</motion.div>
)

/* ----------------------------------------------------------------- page -- */

const SectionLabel = ({ children, count }) => (
	<div className='mb-8 flex items-center gap-4'>
		<p className='shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500'>
			<span className='text-sky-400'>#</span> {children} <span className='text-neutral-700'>({count})</span>
		</p>
		<span className='h-px flex-1 bg-gradient-to-r from-white/10 to-transparent' />
	</div>
)

const Projects = () => {
	const { scrollYProgress } = useScroll()
	const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

	return (
		<MotionConfig reducedMotion='user'>
			<motion.div
				style={{ scaleX: progress }}
				className='fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-400'
			/>

			<section className='relative w-full overflow-hidden bg-black px-4 py-16 sm:px-8 sm:py-24'>
				<div className='absolute inset-0 [background-image:radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_40%)]' />
				<div className='pointer-events-none absolute right-0 top-0 size-[28rem] rounded-full bg-sky-500/[0.06] blur-3xl' />

				<div className='relative z-10 mx-auto max-w-6xl'>
					<header className='max-w-3xl'>
						<motion.p variants={fadeUp} initial='hidden' animate='show' className='font-mono text-xs text-neutral-500 sm:text-sm'>
							<span className='text-emerald-400'>~/projects</span>
							<span className='text-neutral-600'> $ </span>
							<span className='text-neutral-300'>
								<Typewriter words={['git log --oneline --all']} typeSpeed={50} cursor cursorStyle='▌' />
							</span>
						</motion.p>
						<motion.h1
							variants={fadeUp}
							initial='hidden'
							animate='show'
							custom={1}
							className='py-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl'
						>
							<span className='bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text text-transparent'>Things I&apos;ve been</span>{' '}
							<span className='bg-gradient-to-r from-sky-300 via-violet-300 to-emerald-300 bg-clip-text text-transparent'>building.</span>
						</motion.h1>
						<motion.p variants={fadeUp} initial='hidden' animate='show' custom={2} className='text-lg leading-relaxed text-neutral-400'>
							From production systems serving 55 stores to weekend experiments — exploring ideas, solving problems, and having fun with code.
						</motion.p>
					</header>

					<div className='mt-20'>
						<SectionLabel count={featured.length}>selected work</SectionLabel>
						<div className='space-y-8'>
							{featured.map((p, i) => (
								<FeaturedCard key={p.id} project={p} index={i} />
							))}
						</div>
					</div>

					<div className='mt-24'>
						<SectionLabel count={projects.length}>playground</SectionLabel>
						<div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
							{projects.map((p, i) => (
								<PlaygroundCard key={p.title} project={p} index={i} />
							))}
							<ComingSoonCard index={projects.length} />
						</div>
					</div>

					<motion.div variants={fadeUp} {...inView} className='mt-20 flex flex-col items-center gap-4 text-center'>
						<p className='font-mono text-xs text-neutral-600'>// more experiments live on GitHub</p>
						<a
							href='https://github.com/dilshodbek-swe'
							target='_blank'
							rel='noopener noreferrer'
							className='group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] py-2 pl-5 pr-2 text-sm font-semibold text-neutral-100 no-underline transition-colors hover:border-white/30 hover:bg-white/[0.06]'
						>
							<FaGithub className='size-5' />
							github.com/dilshodbek-swe
							<span className='grid size-8 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45'>
								<ArrowUpRight className='size-4' />
							</span>
						</a>
					</motion.div>
				</div>
			</section>
		</MotionConfig>
	)
}

export default Projects
