import React, { useRef } from 'react'
import { X, Clock } from 'lucide-react'
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useSpring } from 'framer-motion'
import { formatDateAndTime, getReadingTime } from '@/lib/blog'

/** Full-screen reader for one post, with a reading-progress bar. */
const BlogModal = ({ blog, onClose }) => {
	const scrollRef = useRef(null)
	const { scrollYProgress } = useScroll({ container: scrollRef })
	const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

	if (!blog) return null
	const date = formatDateAndTime(blog)
	const minutes = getReadingTime(blog.content)

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.25 }}
			className='fixed inset-0 z-[9999] flex justify-center bg-black/70 backdrop-blur-sm'
			onClick={onClose}
			role='dialog'
			aria-modal='true'
			aria-label={blog.title}
		>
			<motion.div
				initial={{ y: 40, opacity: 0, scale: 0.98 }}
				animate={{ y: 0, opacity: 1, scale: 1 }}
				exit={{ y: 30, opacity: 0, scale: 0.98 }}
				transition={{ type: 'spring', damping: 28, stiffness: 300 }}
				onClick={(e) => e.stopPropagation()}
				className='relative my-4 flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl shadow-black sm:my-8 sm:mx-4'
			>
				{/* top bar */}
				<div className='relative flex items-center gap-2 border-b border-white/[0.06] px-4 py-3'>
					<span className='size-3 rounded-full bg-[#ff5f57]' />
					<span className='size-3 rounded-full bg-[#febc2e]' />
					<span className='size-3 rounded-full bg-[#28c840]' />
					<span className='ml-3 truncate font-mono text-xs text-neutral-500'>~/blog/post-{blog.id ?? 'draft'}.md</span>
					<button
						type='button'
						onClick={onClose}
						className='ml-auto grid size-8 cursor-pointer place-items-center rounded-full text-neutral-400 transition-colors hover:bg-white/10 hover:text-white'
						aria-label='Close'
					>
						<X className='size-4' />
					</button>
					<motion.span
						style={{ scaleX: progress }}
						className='absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-sky-400 to-emerald-400'
					/>
				</div>

				<div ref={scrollRef} className='flex-1 overflow-y-auto px-6 py-10 sm:px-12'>
					<p className='flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-neutral-500'>
						{date && <time>{date}</time>}
						<span className='inline-flex items-center gap-1'>
							<Clock className='size-3' />
							{minutes} min read
						</span>
					</p>
					<h1 className='mt-4 bg-gradient-to-b from-neutral-100 to-neutral-400 bg-clip-text text-3xl font-bold leading-tight tracking-tight text-transparent sm:text-5xl'>
						{blog.title}
					</h1>
					<div className='my-8 h-px bg-gradient-to-r from-sky-400/50 via-white/10 to-transparent' />
					<article className='whitespace-pre-wrap text-base leading-8 text-neutral-300 sm:text-lg sm:leading-9 [&::first-letter]:float-left [&::first-letter]:mr-2 [&::first-letter]:bg-gradient-to-b [&::first-letter]:from-sky-300 [&::first-letter]:to-emerald-300 [&::first-letter]:bg-clip-text [&::first-letter]:text-6xl [&::first-letter]:font-bold [&::first-letter]:leading-none [&::first-letter]:text-transparent'>
						{blog.content}
					</article>
					<p className='mt-12 text-center font-mono text-xs text-neutral-600'>— end of post · press Esc to close —</p>
				</div>
			</motion.div>
		</motion.div>
	)
}

export default BlogModal
