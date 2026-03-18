import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

/** Numbered heading that opens each part of the Experience page. */
const SectionHeading = ({ index, kicker, title, description, accent = '#34d399' }) => (
	<motion.header
		initial={{ opacity: 0, y: 24 }}
		whileInView={{ opacity: 1, y: 0 }}
		viewport={{ once: true, margin: '-60px' }}
		transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
		className='relative z-10 mx-auto max-w-5xl'
	>
		<div className='flex items-center gap-4'>
			<span className='font-mono text-5xl font-bold text-transparent [-webkit-text-stroke:1px_#404040] sm:text-6xl'>{index}</span>
			<div className='h-px flex-1' style={{ background: `linear-gradient(90deg, ${accent}80, transparent)` }} />
			<span className='font-mono text-[11px] uppercase tracking-[0.2em]' style={{ color: accent }}>
				{kicker}
			</span>
		</div>
		<h2 className='mt-4 bg-gradient-to-b from-neutral-100 to-neutral-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl'>
			{title}
		</h2>
		{description && <p className='mt-3 max-w-2xl text-neutral-400'>{description}</p>}
	</motion.header>
)

export default SectionHeading
