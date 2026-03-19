import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { RotateCcw, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getBlogTimestamp } from '@/lib/blog'
import { getBlogs } from '@/services/api'
import BlogCard, { BlogCardSkeleton } from '@/components/blog/BlogCard'
import BlogModal from '@/components/blog/BlogModal'

const SORTS = [
	{ id: 'new-old', label: 'Newest' },
	{ id: 'old-new', label: 'Oldest' },
]

const fadeUp = {
	hidden: { opacity: 0, y: 24 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	}),
}

const Blog = () => {
	const [blogs, setBlogs] = useState([])
	const [status, setStatus] = useState('loading') // loading | ready | error
	const [query, setQuery] = useState('')
	const [sort, setSort] = useState('new-old')
	const [selected, setSelected] = useState(null)
	const searchRef = useRef(null)

	const load = useCallback(async () => {
		setStatus('loading')
		try {
			setBlogs(await getBlogs())
			setStatus('ready')
		} catch (err) {
			console.error('Error fetching blogs:', err)
			setStatus('error')
		}
	}, [])

	useEffect(() => {
		load()
	}, [load])

	const visible = useMemo(() => {
		const q = query.trim().toLowerCase()
		return blogs
			.filter(
				(b) =>
					!q || String(b.title ?? '').toLowerCase().includes(q) || String(b.content ?? '').toLowerCase().includes(q),
			)
			.sort((a, b) =>
				sort === 'new-old' ? getBlogTimestamp(b) - getBlogTimestamp(a) : getBlogTimestamp(a) - getBlogTimestamp(b),
			)
	}, [blogs, query, sort])

	// "/" focuses search; Esc closes the reader
	useEffect(() => {
		const onKey = (e) => {
			if (e.key === 'Escape' && selected) setSelected(null)
			if (e.key === '/' && !selected && document.activeElement?.tagName !== 'INPUT') {
				e.preventDefault()
				searchRef.current?.focus()
			}
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [selected])

	// lock page scroll while reading
	useEffect(() => {
		if (!selected) return
		document.body.style.overflow = 'hidden'
		return () => {
			document.body.style.overflow = ''
		}
	}, [selected])

	// the newest post gets the big card when browsing without a search
	const showFeatured = !query.trim() && sort === 'new-old' && visible.length > 0
	const [featured, ...rest] = showFeatured ? visible : [null, ...visible]

	return (
		<MotionConfig reducedMotion='user'>
			<section className='relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-black px-4 py-16 sm:px-8 sm:py-24'>
				<div className='absolute inset-0 [background-image:radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]' />
				<div className='pointer-events-none absolute left-1/3 top-0 size-[28rem] rounded-full bg-sky-500/[0.06] blur-3xl' />

				<div className='relative z-10 mx-auto max-w-5xl'>
					{/* header */}
					<header>
						<motion.p variants={fadeUp} initial='hidden' animate='show' className='font-mono text-xs text-neutral-500 sm:text-sm'>
							<span className='text-emerald-400'>~/blog</span>
							<span className='text-neutral-600'> $ </span>
							<span className='text-neutral-300'>
								<Typewriter words={['cat posts/*.md']} typeSpeed={60} cursor cursorStyle='▌' />
							</span>
						</motion.p>
						<motion.h1
							variants={fadeUp}
							initial='hidden'
							animate='show'
							custom={1}
							className='py-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl'
						>
							<span className='bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text text-transparent'>Notes &amp;</span>{' '}
							<span className='bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent'>thoughts.</span>
						</motion.h1>
						<motion.p variants={fadeUp} initial='hidden' animate='show' custom={2} className='max-w-2xl text-lg leading-relaxed text-neutral-400'>
							Behind-the-scenes stories from what I build — the decisions, the dead ends and the lessons, not just the final result.
						</motion.p>
					</header>

					{/* toolbar */}
					<motion.div
						variants={fadeUp}
						initial='hidden'
						animate='show'
						custom={3}
						className='mt-10 flex flex-col gap-3 sm:flex-row sm:items-center'
					>
						<label className='group relative flex flex-1 items-center'>
							<Search className='pointer-events-none absolute left-4 size-4 text-neutral-500 transition-colors group-focus-within:text-sky-300' />
							<input
								ref={searchRef}
								type='text'
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								placeholder='Search posts…'
								aria-label='Search posts'
								className='w-full rounded-full border border-white/10 bg-white/[0.02] py-3 pl-11 pr-20 text-sm text-neutral-100 placeholder-neutral-600 outline-none transition-all focus:border-sky-400/50 focus:bg-sky-400/[0.03] focus:shadow-[0_0_0_4px_rgba(56,189,248,0.08)]'
							/>
							{query ? (
								<button
									type='button'
									onClick={() => setQuery('')}
									aria-label='Clear search'
									className='absolute right-3 grid size-7 cursor-pointer place-items-center rounded-full text-neutral-500 hover:bg-white/10 hover:text-white'
								>
									<X className='size-4' />
								</button>
							) : (
								<kbd className='pointer-events-none absolute right-4 rounded border border-white/10 px-1.5 font-mono text-[10px] text-neutral-500'>
									/
								</kbd>
							)}
						</label>

						<div className='flex items-center gap-3'>
							<div className='flex gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1'>
								{SORTS.map((s) => (
									<button
										key={s.id}
										type='button'
										onClick={() => setSort(s.id)}
										className={cn(
											'relative cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors',
											sort === s.id ? 'text-white' : 'text-neutral-500 hover:text-neutral-200',
										)}
									>
										{sort === s.id && (
											<motion.span
												layoutId='blog-sort'
												transition={{ type: 'spring', stiffness: 420, damping: 34 }}
												className='absolute inset-0 rounded-full bg-gradient-to-b from-neutral-700/80 to-neutral-900 ring-1 ring-white/15'
											/>
										)}
										<span className='relative'>{s.label}</span>
									</button>
								))}
							</div>
							{status === 'ready' && (
								<span className='shrink-0 font-mono text-xs text-neutral-600'>
									{visible.length} {visible.length === 1 ? 'post' : 'posts'}
								</span>
							)}
						</div>
					</motion.div>

					{/* content */}
					<div className='mt-10'>
						{status === 'loading' && (
							<div className='space-y-4'>
								<BlogCardSkeleton featured />
								<div className='grid gap-4 md:grid-cols-2'>
									<BlogCardSkeleton />
									<BlogCardSkeleton />
								</div>
								<p className='pt-2 text-center font-mono text-xs text-neutral-600'>
									waking up the server<span className='animate-pulse'>…</span>
								</p>
							</div>
						)}

						{status === 'error' && (
							<div className='mx-auto max-w-lg rounded-2xl border border-red-400/20 bg-red-400/[0.03] p-6 text-center font-mono text-sm'>
								<p className='text-red-300'>Error: couldn&apos;t load posts</p>
								<p className='mt-1 text-xs text-neutral-500'>The server may still be waking up. Try again in a moment.</p>
								<button
									type='button'
									onClick={load}
									className='mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-neutral-300 transition-colors hover:border-white/25 hover:text-white'
								>
									<RotateCcw className='size-3.5' />
									retry
								</button>
							</div>
						)}

						{status === 'ready' && visible.length === 0 && (
							<p className='py-16 text-center font-mono text-sm text-neutral-500'>
								{query ? (
									<>
										no posts match <span className='text-neutral-300'>&quot;{query}&quot;</span>
									</>
								) : (
									'no posts yet — the first one is on its way.'
								)}
							</p>
						)}

						{status === 'ready' && visible.length > 0 && (
							<div className='space-y-4'>
								{featured && <BlogCard key={`f-${featured.id}`} blog={featured} onOpen={setSelected} featured />}
								<motion.div layout className='grid gap-4 md:grid-cols-2'>
									<AnimatePresence mode='popLayout'>
										{rest.map((b, i) => (
											<BlogCard key={b.id ?? b._id ?? i} blog={b} onOpen={setSelected} index={i} />
										))}
									</AnimatePresence>
								</motion.div>
							</div>
						)}
					</div>
				</div>
			</section>

			<AnimatePresence>{selected && <BlogModal blog={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
		</MotionConfig>
	)
}

export default Blog
