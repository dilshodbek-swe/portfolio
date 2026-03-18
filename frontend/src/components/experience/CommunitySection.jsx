import React, { useEffect, useRef, useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { MapPin, Users } from 'lucide-react'
import Highlight from '@/components/experience/Highlight'
import { community } from '@/data/experience'

// Google's four brand colours, one per stat / orbiting dot.
const COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853']

const CountUp = ({ value, suffix = '' }) => {
	const ref = useRef(null)
	const inView = useInView(ref, { once: true, margin: '-40px' })
	const reduce = useReducedMotion()
	const [n, setN] = useState(reduce ? value : 0)

	useEffect(() => {
		if (!inView || reduce) return
		const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setN })
		return () => c.stop()
	}, [inView, value, reduce])

	return (
		<span ref={ref} className='tabular-nums'>
			{Math.round(n).toLocaleString('en-US')}
			{suffix}
		</span>
	)
}

/** "GDSC" badge with four coloured dots orbiting it. */
const OrbitBadge = () => (
	<div className='relative mx-auto grid size-52 shrink-0 place-items-center sm:size-60'>
		{[0, 1, 2].map((ring) => (
			<span
				key={ring}
				className='absolute rounded-full border border-dashed border-white/10'
				style={{ inset: `${ring * 14}%` }}
			/>
		))}
		{COLORS.map((color, i) => (
			<motion.span
				key={color}
				className='absolute inset-0'
				animate={{ rotate: 360 }}
				transition={{ duration: 14 + i * 4, repeat: Infinity, ease: 'linear', delay: -i * 3 }}
				style={{ padding: `${(i % 3) * 14}%` }}
			>
				<span className='relative block size-full'>
					<span
						className='absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full'
						style={{ background: color, boxShadow: `0 0 16px ${color}` }}
					/>
				</span>
			</motion.span>
		))}
		<div className='relative grid size-24 place-items-center rounded-full bg-neutral-950 ring-1 ring-white/10 sm:size-28'>
			<div className='text-center'>
				<p className='font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl'>
					{community.short.split('').map((ch, i) => (
						<span key={i} style={{ color: COLORS[i] }}>
							{ch}
						</span>
					))}
				</p>
				<p className='font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500'>team lead</p>
			</div>
		</div>
	</div>
)

/** Event "ticket" with a perforated edge. */
const Ticket = ({ topic, color, i }) => (
	<motion.div
		initial={{ opacity: 0, rotate: -6, y: 20 }}
		whileInView={{ opacity: 1, rotate: i % 2 ? 2 : -2, y: 0 }}
		whileHover={{ rotate: 0, y: -4 }}
		viewport={{ once: true }}
		transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.08 }}
		className='relative flex items-stretch overflow-hidden rounded-xl bg-neutral-950 ring-1 ring-white/10'
	>
		<span className='w-1.5' style={{ background: color }} />
		<div className='px-4 py-3'>
			<p className='font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500'>track</p>
			<p className='text-lg font-bold text-neutral-100'>{topic}</p>
		</div>
		<div className='relative ml-auto flex items-center border-l border-dashed border-white/15 px-3'>
			<span className='absolute -top-2 left-0 size-4 -translate-x-1/2 rounded-full bg-black' />
			<span className='absolute -bottom-2 left-0 size-4 -translate-x-1/2 rounded-full bg-black' />
			<span className='font-mono text-[10px] text-neutral-500 [writing-mode:vertical-rl]'>#{String(i + 1).padStart(2, '0')}</span>
		</div>
	</motion.div>
)

const CommunitySection = () => (
	<motion.div
		initial={{ opacity: 0, y: 40 }}
		whileInView={{ opacity: 1, y: 0 }}
		viewport={{ once: true, margin: '-60px' }}
		transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
		className='relative z-10 mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/80 p-6 backdrop-blur-sm sm:p-10'
	>
		{/* four-colour top edge + soft glows */}
		<div className='absolute inset-x-0 top-0 flex h-1'>
			{COLORS.map((c) => (
				<span key={c} className='flex-1' style={{ background: c }} />
			))}
		</div>
		<div className='pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-[#4285F4]/10 blur-3xl' />
		<div className='pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-[#34A853]/10 blur-3xl' />

		<div className='relative grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14'>
			<OrbitBadge />

			<div>
				<p className='flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-neutral-500'>
					<span className='inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2.5 py-0.5 text-neutral-300 ring-1 ring-white/10'>
						<Users className='size-3.5' />
						community
					</span>
					<span>{community.period}</span>
					<span className='inline-flex items-center gap-1'>
						<MapPin className='size-3' />
						{community.location}
					</span>
				</p>
				<h3 className='mt-4 text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl'>{community.role}</h3>
				<p className='mt-1 text-lg text-neutral-400'>{community.org}</p>

				<ul className='mt-6 space-y-3'>
					{community.bullets.map((b, i) => (
						<li key={b} className='flex gap-3 text-sm leading-relaxed text-neutral-400 sm:text-[15px]'>
							<span className='mt-2 size-1.5 shrink-0 rounded-full' style={{ background: COLORS[i % 4] }} />
							<span>
								<Highlight text={b} />
							</span>
						</li>
					))}
				</ul>
			</div>
		</div>

		{/* stats */}
		<div className='relative mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4'>
			{community.stats.map((s, i) => (
				<div
					key={s.label}
					className='group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40 px-4 py-5 transition-colors duration-300 hover:border-white/20'
				>
					<span className='absolute inset-x-0 top-0 h-0.5' style={{ background: COLORS[i] }} />
					<span
						className='pointer-events-none absolute -right-6 -top-6 size-20 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40'
						style={{ background: COLORS[i] }}
					/>
					<p className='relative text-3xl font-bold text-white sm:text-4xl'>
						<CountUp value={s.value} suffix={s.suffix} />
					</p>
					<p className='relative mt-1 text-xs text-neutral-500 sm:text-sm'>{s.label}</p>
				</div>
			))}
		</div>

		{/* event tracks */}
		<div className='relative mt-8'>
			<p className='mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600'>
				<span style={{ color: COLORS[2] }}>#</span> event tracks
			</p>
			<div className='grid gap-3 sm:grid-cols-3'>
				{community.topics.map((t, i) => (
					<Ticket key={t} topic={t} color={COLORS[i]} i={i} />
				))}
			</div>
		</div>
	</motion.div>
)

export default CommunitySection
