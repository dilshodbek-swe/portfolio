import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { ArrowUpRight, PenLine } from 'lucide-react'
import { cn } from '@/lib/utils'
import { socials } from '@/data/socials'
import { BLOG_OPEN } from '@/config/features'

const links = [
	{ path: '/about', label: 'About' },
	{ path: '/skills', label: 'Skills' },
	{ path: '/experience', label: 'Experience' },
	{ path: '/projects', label: 'Projects' },
	{ path: '/contact', label: 'Contact' },
]

const spring = { type: 'spring', stiffness: 420, damping: 34 }

/** Live local time in Budapest, ticking every second. */
const useLocalTime = () => {
	const format = () =>
		new Intl.DateTimeFormat('en-GB', {
			hour: '2-digit',
			minute: '2-digit',
			timeZone: 'Europe/Budapest',
		}).format(new Date())

	const [time, setTime] = useState(format)
	useEffect(() => {
		const id = setInterval(() => setTime(format()), 1000)
		return () => clearInterval(id)
	}, [])
	return time
}

const Logo = () => (
	<Link to='/' className='group flex items-center gap-2.5 no-underline' aria-label='Home'>
		<span className='relative grid size-9 place-items-center overflow-hidden rounded-xl p-px'>
			{/* rotating conic border */}
			<span className='absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#38bdf8_90deg,transparent_180deg,#34d399_270deg,transparent_360deg)] opacity-70 transition-opacity group-hover:opacity-100' />
			<span className='relative grid size-full place-items-center rounded-[11px] bg-neutral-950 font-mono text-sm font-bold tracking-tighter text-neutral-100'>
				DG
			</span>
		</span>
		<span className='hidden font-mono text-sm text-neutral-400 transition-colors group-hover:text-neutral-200 sm:inline'>
			<span className='text-sky-400'>~/</span>dilshodbek
			<span className='ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 animate-pulse bg-neutral-400' />
		</span>
	</Link>
)

const DesktopLinks = ({ pathname }) => {
	const [hovered, setHovered] = useState(null)

	return (
		<div
			onMouseLeave={() => setHovered(null)}
			className='relative flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md'
		>
			{links.map((link, i) => {
				const active = pathname === link.path
				return (
					<Link
						key={link.path}
						to={link.path}
						onMouseEnter={() => setHovered(link.path)}
						className={cn(
							'relative rounded-full px-3.5 py-1.5 text-sm font-medium no-underline transition-colors duration-200',
							active ? 'text-white' : 'text-neutral-400 hover:text-neutral-100',
						)}
					>
						{hovered === link.path && !active && (
							<motion.span
								layoutId='nav-hover'
								transition={spring}
								className='absolute inset-0 rounded-full bg-white/[0.06]'
							/>
						)}
						{active && (
							<motion.span
								layoutId='nav-active'
								transition={spring}
								className='absolute inset-0 rounded-full bg-gradient-to-b from-neutral-700/80 to-neutral-900 ring-1 ring-white/15'
							>
								<span className='absolute -top-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-400 to-transparent' />
								<span className='absolute -top-1 left-1/2 h-2 w-8 -translate-x-1/2 rounded-full bg-sky-400/40 blur-md' />
							</motion.span>
						)}
						<span className='relative z-10 flex items-baseline gap-1'>
							<span
								className={cn(
									'font-mono text-[10px] transition-colors',
									active ? 'text-sky-400' : 'text-neutral-600',
								)}
							>
								0{i + 1}
							</span>
							{link.label}
						</span>
					</Link>
				)
			})}
		</div>
	)
}

const SOON_MS = 3200

/** Shows the "coming soon" toast; clicking again restarts the timer. */
const useSoonToast = () => {
	const [visible, setVisible] = useState(false)
	// bumped on every click so the toast re-mounts and its progress bar restarts
	const [id, setId] = useState(0)
	const timer = useRef(null)

	const show = () => {
		clearTimeout(timer.current)
		setId((n) => n + 1)
		setVisible(true)
		timer.current = setTimeout(() => setVisible(false), SOON_MS)
	}

	useEffect(() => () => clearTimeout(timer.current), [])
	return [visible && id, show, () => setVisible(false)]
}

const SoonBadge = () => (
	<span className='rounded-full bg-sky-400/10 px-1.5 font-mono text-[9px] uppercase leading-4 tracking-wider text-sky-300 ring-1 ring-sky-400/30'>
		soon
	</span>
)

/** "Personal blog" pill. Links to /blog once it is open, otherwise shows the toast. */
const BlogButton = ({ className, onClick }) => {
	const shell = cn(
		'group relative inline-block cursor-pointer rounded-full bg-slate-800 p-px text-xs font-semibold leading-6 text-white no-underline shadow-2xl shadow-zinc-900',
		className,
	)
	const inner = (
		<>
			<span className='absolute inset-0 overflow-hidden rounded-full'>
				<span className='absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
			</span>
			<span className='relative z-10 flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-0.5 text-neutral-300 ring-1 ring-white/10'>
				Personal blog
				{BLOG_OPEN ? (
					<ArrowUpRight className='size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
				) : (
					<SoonBadge />
				)}
			</span>
			<span className='absolute bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40' />
		</>
	)

	return BLOG_OPEN ? (
		<Link to='/blog' className={shell}>
			{inner}
		</Link>
	) : (
		<button type='button' onClick={onClick} aria-disabled='true' className={shell}>
			{inner}
		</button>
	)
}

const SoonToast = ({ onClose }) => (
	<motion.div
		role='status'
		initial={{ opacity: 0, y: -16, scale: 0.96, filter: 'blur(6px)' }}
		animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
		exit={{ opacity: 0, y: -10, scale: 0.97, filter: 'blur(4px)', transition: { duration: 0.2 } }}
		transition={{ type: 'spring', stiffness: 380, damping: 30 }}
		onClick={onClose}
		className='fixed bottom-6 left-1/2 z-[70] lg:bottom-auto lg:top-20 w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 cursor-pointer'
	>
		<div className='relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/95 p-4 shadow-2xl shadow-sky-500/10 backdrop-blur-xl'>
			<div className='pointer-events-none absolute -left-10 -top-10 size-32 rounded-full bg-sky-500/15 blur-2xl' />
			<div className='relative flex items-start gap-3'>
				<span className='relative grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-sky-400/20 to-emerald-400/10 ring-1 ring-sky-400/30'>
					<motion.span
						animate={{ rotate: [0, -12, 10, -6, 0], y: [0, -1, 0] }}
						transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.6 }}
					>
						<PenLine className='size-4 text-sky-300' />
					</motion.span>
				</span>
				<div>
					<p className='text-sm font-semibold text-neutral-100'>
						Personal blog is <span className='bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent'>coming soon</span>
					</p>
					<p className='mt-0.5 font-mono text-[11px] leading-4 text-neutral-500'>
						// still drafting the first posts — check back shortly
					</p>
				</div>
			</div>
			<motion.span
				initial={{ scaleX: 1 }}
				animate={{ scaleX: 0 }}
				transition={{ duration: SOON_MS / 1000, ease: 'linear' }}
				className='absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-sky-400 to-emerald-400'
			/>
		</div>
	</motion.div>
)

const MenuToggle = ({ open, onClick }) => (
	<button
		type='button'
		onClick={onClick}
		aria-label={open ? 'Close menu' : 'Open menu'}
		aria-expanded={open}
		className='relative grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md lg:hidden'
	>
		<motion.span
			animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
			transition={spring}
			className='absolute h-px w-4 bg-neutral-100'
		/>
		<motion.span
			animate={open ? { rotate: -45, y: 0, width: 16 } : { rotate: 0, y: 4, width: 10 }}
			transition={spring}
			className='absolute h-px w-4 bg-neutral-100'
		/>
	</button>
)

const MobileMenu = ({ pathname, time, onSoon }) => (
	<motion.div
		initial={{ clipPath: 'circle(0% at calc(100% - 2.25rem) 2rem)' }}
		animate={{ clipPath: 'circle(150% at calc(100% - 2.25rem) 2rem)' }}
		exit={{ clipPath: 'circle(0% at calc(100% - 2.25rem) 2rem)' }}
		transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
		className='fixed inset-0 z-40 flex flex-col bg-neutral-950 px-6 pb-8 pt-24 lg:hidden'
	>
		<div className='pointer-events-none absolute inset-0 [background-image:radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]' />
		<div className='pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-sky-500/10 blur-3xl' />

		<nav className='relative flex flex-col'>
			{[...links, { path: '/blog', label: 'Blog', soon: !BLOG_OPEN }].map((link, i) => {
				const active = pathname === link.path
				const Item = link.soon ? 'button' : Link
				return (
					<motion.div
						key={link.path}
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 20, transition: { duration: 0.15 } }}
						transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
						className='border-b border-white/[0.06]'
					>
						<Item
							{...(link.soon
								? { type: 'button', onClick: onSoon, 'aria-disabled': 'true' }
								: { to: link.path })}
							className='group flex w-full items-baseline gap-4 py-3 text-left no-underline'
						>
							<span className={cn('font-mono text-xs', active ? 'text-sky-400' : 'text-neutral-600')}>
								0{i + 1}
							</span>
							<span
								className={cn(
									'text-4xl font-bold tracking-tight transition-all duration-300 group-hover:translate-x-2',
									active
										? 'bg-gradient-to-r from-white to-sky-300 bg-clip-text text-transparent'
										: 'text-neutral-400 group-hover:text-white',
								)}
							>
								{link.label}
							</span>
							{active && <span className='ml-auto size-2 self-center rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]' />}
							{link.soon && (
								<span className='self-center'>
									<SoonBadge />
								</span>
							)}
						</Item>
					</motion.div>
				)
			})}
		</nav>

		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1, transition: { delay: 0.65 } }}
			exit={{ opacity: 0, transition: { duration: 0.1 } }}
			className='relative mt-auto flex items-end justify-between'
		>
			<div className='font-mono text-xs leading-5 text-neutral-500'>
				<div>Budapest, HU</div>
				<div className='text-neutral-300'>{time} local</div>
			</div>
			<div className='flex gap-4'>
				{socials.map(({ label, href, icon, hover }) => {
					const Icon = icon
					return (
					<a
						key={label}
						href={href}
						target='_blank'
						rel='noreferrer'
						aria-label={label}
						className={cn('text-xl text-neutral-500 transition-colors', hover)}
					>
						<Icon />
					</a>
					)
				})}
			</div>
		</motion.div>
	</motion.div>
)

const Navbar = () => {
	const { pathname, state } = useLocation()
	const navigate = useNavigate()
	const time = useLocalTime()
	const [scrolled, setScrolled] = useState(false)
	const [open, setOpen] = useState(false)
	const [soonId, showSoon, hideSoon] = useSoonToast()

	// arrived via the closed /blog route: show the toast, then clear the flag
	useEffect(() => {
		if (!state?.blogSoon) return
		showSoon()
		navigate(pathname, { replace: true, state: null })
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [state])

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8)
		onScroll()
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	// close the mobile menu on navigation
	useEffect(() => setOpen(false), [pathname])

	// lock page scroll while the mobile menu is open
	useEffect(() => {
		document.body.style.overflow = open ? 'hidden' : ''
		return () => {
			document.body.style.overflow = ''
		}
	}, [open])

	return (
		<MotionConfig reducedMotion='user'>
			<header
				className={cn(
					'sticky top-0 z-50 h-16 w-full transition-[background-color,border-color,backdrop-filter] duration-300',
					open
						? 'border-b border-transparent bg-transparent'
						: scrolled
							? 'border-b border-white/[0.06] bg-black/60 backdrop-blur-xl'
							: 'border-b border-transparent bg-black',
				)}
			>
				<div className='mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6'>
					<Logo />

					<nav className='absolute left-1/2 hidden -translate-x-1/2 lg:block'>
						<DesktopLinks pathname={pathname} />
					</nav>

					<div className='flex items-center gap-4'>
						<span className='hidden items-center gap-2 font-mono text-xs text-neutral-500 xl:flex'>
							<span className='relative flex size-1.5'>
								<span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
								<span className='relative inline-flex size-1.5 rounded-full bg-emerald-400' />
							</span>
							BUD <span className='text-neutral-300'>{time}</span>
						</span>
						<BlogButton className='hidden lg:inline-block' onClick={showSoon} />
						<MenuToggle open={open} onClick={() => setOpen((v) => !v)} />
					</div>
				</div>
			</header>

			<AnimatePresence>{open && <MobileMenu pathname={pathname} time={time} onSoon={showSoon} />}</AnimatePresence>
			<AnimatePresence>{soonId ? <SoonToast key={soonId} onClose={hideSoon} /> : null}</AnimatePresence>
		</MotionConfig>
	)
}

export default Navbar
