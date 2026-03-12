import React from 'react'
import { cn } from '@/lib/utils'

/** Endless horizontal ticker. The list is rendered twice so the loop is seamless. */
const TechMarquee = ({ items, className }) => (
	<div
		className={cn(
			'group relative w-full overflow-hidden border-y border-white/5 bg-black/40 py-3 backdrop-blur-sm',
			'[mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]',
			className,
		)}
		aria-label='Tech stack'
	>
		<div className='flex w-max animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none'>
			{[0, 1].map((copy) => (
				<ul key={copy} className='flex shrink-0 items-center' aria-hidden={copy === 1}>
					{items.map((item) => (
						<li
							key={item}
							className='flex items-center gap-6 pr-6 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-neutral-200 sm:text-sm'
						>
							{item}
							<span className='text-neutral-700'>✦</span>
						</li>
					))}
				</ul>
			))}
		</div>
	</div>
)

export default TechMarquee
