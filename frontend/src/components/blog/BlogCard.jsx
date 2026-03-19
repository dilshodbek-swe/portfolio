import React, { useRef } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { ArrowUpRight, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatDate, getPreviewText, getReadingTime } from '@/lib/blog'

/** Post card. `featured` renders the large "latest post" variant. */
const BlogCard = ({ blog, onOpen, featured = false, index = 0 }) => {
	const ref = useRef(null)
	const date = formatDate(blog)
	const minutes = getReadingTime(blog.content)
	const preview = getPreviewText(blog.content, featured ? 4 : 2)

	const handleMove = (e) => {
		const r = ref.current.getBoundingClientRect()
		ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
		ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
	}

	return (
		<motion.article
			ref={ref}
			layout
			initial={{ opacity: 0, y: 24 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, scale: 0.97 }}
			transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
			onMouseMove={handleMove}
			className={cn(
				'group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.015] transition-colors duration-300 hover:border-white/20',
				featured ? 'p-6 sm:p-10' : 'p-6',
			)}
		>
			<div
				className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
				style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgba(56,189,248,0.08), transparent 65%)' }}
			/>
			{featured && (
				<>
					<div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent' />
					<div className='pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-sky-500/10 blur-3xl' />
				</>
			)}

			{/* the whole card is the button, the rest is decoration */}
			<button
				type='button'
				onClick={() => onOpen(blog)}
				className='absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-sky-400'
				aria-label={`Read “${blog.title}”`}
			/>

			<div className='relative flex h-full flex-col'>
				<div className='flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-neutral-500'>
					{featured && (
						<span className='inline-flex items-center gap-1.5 rounded-full bg-sky-400/10 px-2 py-0.5 uppercase tracking-wider text-sky-300 ring-1 ring-sky-400/30'>
							<span className='size-1.5 rounded-full bg-sky-400' />
							latest
						</span>
					)}
					{date && <time>{date}</time>}
					<span className='inline-flex items-center gap-1'>
						<Clock className='size-3' />
						{minutes} min read
					</span>
				</div>

				<h2
					className={cn(
						'mt-3 font-bold tracking-tight text-neutral-100 transition-colors group-hover:text-white',
						featured ? 'text-3xl sm:text-4xl' : 'text-xl',
					)}
				>
					{blog.title}
				</h2>

				<p className={cn('mt-3 leading-relaxed text-neutral-400', featured ? 'line-clamp-4 text-lg' : 'line-clamp-3 text-sm')}>
					{preview}
				</p>

				<span
					className={cn(
						'mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs text-neutral-500 transition-colors group-hover:text-sky-300',
					)}
				>
					read post
					<ArrowUpRight className='size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
				</span>
			</div>
		</motion.article>
	)
}

export const BlogCardSkeleton = ({ featured = false }) => (
	<div className={cn('overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015]', featured ? 'p-6 sm:p-10' : 'p-6')}>
		<div className='animate-pulse space-y-3'>
			<div className='h-3 w-40 rounded-full bg-white/[0.06]' />
			<div className={cn('rounded-full bg-white/[0.08]', featured ? 'h-8 w-3/4' : 'h-5 w-2/3')} />
			<div className='h-3 w-full rounded-full bg-white/[0.05]' />
			<div className='h-3 w-5/6 rounded-full bg-white/[0.05]' />
		</div>
	</div>
)

export default BlogCard
