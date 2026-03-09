import React, { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

const format = (n) => Math.round(n).toLocaleString('en-US')

/** Number that counts up from 0 the first time it scrolls into view. */
const StatCounter = ({ value, prefix = '', suffix = '', label }) => {
	const ref = useRef(null)
	const inView = useInView(ref, { once: true, margin: '-40px' })
	const reduceMotion = useReducedMotion()
	const [display, setDisplay] = useState(reduceMotion ? value : 0)

	useEffect(() => {
		if (!inView || reduceMotion) return
		const controls = animate(0, value, {
			duration: 1.6,
			ease: [0.16, 1, 0.3, 1],
			onUpdate: setDisplay,
		})
		return () => controls.stop()
	}, [inView, value, reduceMotion])

	return (
		<div
			ref={ref}
			className='group relative rounded-xl border border-white/10 bg-black/40 px-4 py-5 backdrop-blur-sm transition-colors duration-300 hover:border-white/20'
		>
			<div className='bg-gradient-to-b from-neutral-100 to-neutral-500 bg-clip-text text-3xl font-bold tabular-nums text-transparent sm:text-4xl'>
				{prefix}
				{format(display)}
				{suffix}
			</div>
			<p className='mt-2 text-xs leading-snug text-neutral-500 sm:text-sm'>{label}</p>
		</div>
	)
}

export default StatCounter
