import { useRef } from 'react'
import { Link } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion, MotionConfig } from 'framer-motion'
import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { socials } from '@/data/socials'
import { summary } from '@/data/experience'
import { BLOG_OPEN } from '@/config/features'

const pages = [
	{ path: '/', label: 'Home' },
	{ path: '/about', label: 'About' },
	{ path: '/skills', label: 'Skills' },
	{ path: '/experience', label: 'Experience' },
	{ path: '/projects', label: 'Projects' },
	{ path: '/contact', label: 'Contact' },
	...(BLOG_OPEN ? [{ path: '/blog', label: 'Blog' }] : []),
]

const reveal = {
	hidden: { opacity: 0, y: 24 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	}),
}

const ColumnTitle = ({ children }) => (
	<p className='mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600'>
		<span className='text-sky-400'>#</span> {children}
	</p>
)

/** Big call-to-action at the top of the footer. */
const Cta = () => (
	<motion.div
		variants={reveal}
		initial='hidden'
		whileInView='show'
		viewport={{ once: true, margin: '-80px' }}
		className='flex flex-col items-start justify-between gap-8 border-b border-white/[0.06] pb-14 md:flex-row md:items-end'
	>
		<div>
			<p className='font-mono text-xs text-neutral-500'>
				<span className='text-emerald-400'>$</span> echo &quot;what&apos;s next?&quot;
			</p>
			<h2 className='mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-neutral-100 sm:text-5xl md:text-6xl'>
				Got an idea?
				<br />
				<span className='bg-gradient-to-r from-sky-300 via-neutral-100 to-emerald-300 bg-clip-text text-transparent'>
					Let&apos;s build it together.
				</span>
			</h2>
		</div>

		<Link
			to='/contact'
			className='group relative inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-black no-underline transition-transform duration-300 hover:scale-[1.03]'
		>
			<span className='absolute inset-0 -translate-x-full bg-gradient-to-r from-sky-300 to-emerald-300 transition-transform duration-500 ease-out group-hover:translate-x-0' />
			<span className='relative'>Start a conversation</span>
			<span className='relative grid size-9 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45'>
				<ArrowUpRight className='size-4' />
			</span>
		</Link>
	</motion.div>
)

/** Oversized name: outlined by default, filled with a gradient under the cursor. */
const GiantName = () => {
	const ref = useRef(null)

	const handleMove = (e) => {
		const r = ref.current.getBoundingClientRect()
		ref.current.style.setProperty('--fx', `${e.clientX - r.left}px`)
		ref.current.style.setProperty('--fy', `${e.clientY - r.top}px`)
	}

	const text = 'DILSHODBEK'
	const base = 'block select-none whitespace-nowrap text-center text-[15.5vw] font-black leading-[0.8] tracking-tighter xl:text-[12.5rem]'

	return (
		<div
			ref={ref}
			onMouseMove={handleMove}
			aria-hidden='true'
			className='relative mt-10 overflow-hidden pt-4 [--fx:50%] [--fy:120%]'
		>
			<span className={`${base} text-transparent [-webkit-text-stroke:1px_#262626]`}>{text}</span>
			<span
				className={`${base} absolute inset-x-0 top-4 bg-gradient-to-b from-sky-300 via-neutral-200 to-emerald-300 bg-clip-text text-transparent`}
				style={{
					maskImage: 'radial-gradient(260px circle at var(--fx) var(--fy), black 20%, transparent 70%)',
					WebkitMaskImage: 'radial-gradient(260px circle at var(--fx) var(--fy), black 20%, transparent 70%)',
				}}
			>
				{text}
			</span>
			{/* fade the bottom so the letters sink into the page */}
			<div className='pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent' />
		</div>
	)
}

const Footer = () => {
	const year = new Date().getFullYear()

	return (
		<MotionConfig reducedMotion='user'>
			<footer className='relative w-full overflow-hidden border-t border-white/[0.06] bg-black'>
				{/* glow line + dotted backdrop */}
				<div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent' />
				<div className='pointer-events-none absolute left-1/2 top-0 h-40 w-2/3 -translate-x-1/2 rounded-full bg-sky-500/[0.07] blur-3xl' />
				<div className='pointer-events-none absolute inset-0 [background-image:radial-gradient(#1c1c1c_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]' />

				<div className='relative mx-auto max-w-7xl px-4 pt-20 sm:px-6'>
					<Cta />

					<div className='grid grid-cols-2 gap-10 pt-14 md:grid-cols-12'>
						{/* brand */}
						<motion.div
							variants={reveal}
							initial='hidden'
							whileInView='show'
							viewport={{ once: true }}
							className='col-span-2 md:col-span-5'
						>
							<Link to='/' className='inline-flex items-center gap-2.5 no-underline'>
								<span className='grid size-9 place-items-center rounded-xl bg-neutral-900 font-mono text-sm font-bold tracking-tighter text-neutral-100 ring-1 ring-white/10'>
									DG
								</span>
								<span className='font-mono text-sm text-neutral-300'>
									<span className='text-sky-400'>~/</span>dilshodbek
								</span>
							</Link>
							<p className='mt-5 max-w-sm text-sm leading-6 text-neutral-500'>
								{summary.role} crafting fast, accessible interfaces with React &amp; TypeScript — and the APIs behind them.
							</p>
							<div className='mt-6 flex flex-wrap gap-2 font-mono text-[11px]'>
								<span className='inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-emerald-300'>
									<span className='relative flex size-1.5'>
										<span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
										<span className='relative inline-flex size-1.5 rounded-full bg-emerald-400' />
									</span>
									{summary.availability}
								</span>
								<span className='inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-neutral-400'>
									<MapPin className='size-3' />
									{summary.location}
								</span>
							</div>
						</motion.div>

						{/* pages */}
						<motion.div
							variants={reveal}
							initial='hidden'
							whileInView='show'
							viewport={{ once: true }}
							custom={1}
							className='md:col-span-3 md:col-start-7'
						>
							<ColumnTitle>Navigate</ColumnTitle>
							<ul className='space-y-2.5'>
								{pages.map((p) => (
									<li key={p.path}>
										<Link
											to={p.path}
											className='group inline-flex items-center text-sm text-neutral-400 no-underline transition-colors hover:text-white'
										>
											<span className='h-px w-0 bg-sky-400 transition-all duration-300 group-hover:mr-2 group-hover:w-4' />
											{p.label}
										</Link>
									</li>
								))}
								{!BLOG_OPEN && (
									<li className='inline-flex items-center gap-2 text-sm text-neutral-600'>
										Blog
										<span className='rounded-full bg-sky-400/10 px-1.5 font-mono text-[9px] uppercase leading-4 tracking-wider text-sky-300 ring-1 ring-sky-400/30'>
											soon
										</span>
									</li>
								)}
							</ul>
						</motion.div>

						{/* socials */}
						<motion.div
							variants={reveal}
							initial='hidden'
							whileInView='show'
							viewport={{ once: true }}
							custom={2}
							className='md:col-span-3'
						>
							<ColumnTitle>Elsewhere</ColumnTitle>
							<ul className='space-y-2.5'>
								{socials.map((s) => {
									const Icon = s.icon
									return (
										<li key={s.label}>
											<a
												href={s.href}
												target='_blank'
												rel='noreferrer'
												className='group inline-flex items-center gap-2.5 text-sm text-neutral-400 no-underline transition-colors hover:text-white'
											>
												<Icon className={`size-4 transition-colors ${s.hover}`} />
												{s.label}
												<ArrowUpRight className='size-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100' />
											</a>
										</li>
									)
								})}
							</ul>
						</motion.div>
					</div>

					<GiantName />
				</div>

				{/* bottom bar */}
				<div className='relative border-t border-white/[0.06]'>
					<div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 font-mono text-[11px] text-neutral-600 sm:flex-row sm:px-6'>
						<p>© {year} Dilshodbek Gulomov. All rights reserved.</p>
						<p className='hidden md:block'>
							built with <span className='text-sky-400'>React</span> + <span className='text-sky-400'>Tailwind</span> · deployed on{' '}
							<span className='text-neutral-400'>Vercel</span>
						</p>
						<button
							type='button'
							onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
							className='group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-neutral-400 transition-colors hover:border-sky-400/40 hover:text-white'
						>
							back to top
							<ArrowUp className='size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5' />
						</button>
					</div>
				</div>
			</footer>
		</MotionConfig>
	)
}

export default Footer
