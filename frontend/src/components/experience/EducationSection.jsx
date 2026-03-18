import React, { useRef } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Award, BookOpen, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { education } from '@/data/experience'

const ACCENT = '#38bdf8'

/** Share of the programme already completed, 0–100. */
const progressOf = (start, end) => {
	const s = new Date(start).getTime()
	const e = new Date(end).getTime()
	return Math.round(Math.min(1, Math.max(0, (Date.now() - s) / (e - s))) * 100)
}

/** Circular GPA gauge. */
const GpaRing = ({ value, of }) => {
	const r = 42
	const c = 2 * Math.PI * r
	const pct = Number(value) / Number(of)

	return (
		<div className='relative grid size-28 shrink-0 place-items-center'>
			<svg viewBox='0 0 100 100' className='absolute inset-0 -rotate-90'>
				<circle cx='50' cy='50' r={r} fill='none' stroke='rgba(255,255,255,0.06)' strokeWidth='6' />
				<motion.circle
					cx='50'
					cy='50'
					r={r}
					fill='none'
					stroke='url(#gpa-gradient)'
					strokeWidth='6'
					strokeLinecap='round'
					strokeDasharray={c}
					initial={{ strokeDashoffset: c }}
					whileInView={{ strokeDashoffset: c * (1 - pct) }}
					viewport={{ once: true }}
					transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
				/>
				<defs>
					<linearGradient id='gpa-gradient' x1='0' x2='1' y1='0' y2='1'>
						<stop offset='0%' stopColor='#38bdf8' />
						<stop offset='100%' stopColor='#fcd34d' />
					</linearGradient>
				</defs>
			</svg>
			<div className='text-center'>
				<p className='text-2xl font-bold text-white'>{value}</p>
				<p className='font-mono text-[10px] text-neutral-500'>/ {of} GPA</p>
			</div>
		</div>
	)
}

const DegreeCard = ({ item, i }) => {
	const ref = useRef(null)
	const active = item.status === 'in progress'
	const progress = progressOf(item.start, item.end)

	const handleMove = (e) => {
		const r = ref.current.getBoundingClientRect()
		ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
		ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
	}

	return (
		<motion.article
			ref={ref}
			onMouseMove={handleMove}
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-60px' }}
			transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
			className='group relative flex flex-col overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-b from-sky-400/[0.04] to-transparent p-6 sm:p-8'
		>
			<div
				className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
				style={{ background: 'radial-gradient(400px circle at var(--x) var(--y), rgba(56,189,248,0.10), transparent 65%)' }}
			/>
			{/* faint mortarboard watermark */}
			<GraduationCap className='pointer-events-none absolute -bottom-6 -right-6 size-40 text-sky-400/[0.05] transition-transform duration-700 group-hover:-rotate-12' />

			<div className='relative flex flex-wrap items-center justify-between gap-3 font-mono text-xs'>
				<span
					className={cn(
						'inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 ring-1',
						active ? 'bg-sky-400/10 text-sky-300 ring-sky-400/30' : 'bg-amber-300/10 text-amber-200 ring-amber-300/30',
					)}
				>
					{active && (
						<span className='relative flex size-1.5'>
							<span className='absolute inline-flex size-full animate-ping rounded-full bg-sky-400 opacity-60' />
							<span className='relative inline-flex size-1.5 rounded-full bg-sky-400' />
						</span>
					)}
					{item.status}
				</span>
				<span className='text-neutral-500'>{item.period}</span>
			</div>

			<div className='relative mt-5 flex items-start justify-between gap-5'>
				<div>
					<h3 className='text-xl font-bold text-neutral-100 sm:text-2xl'>{item.degree}</h3>
					<p className='mt-1 text-sky-200/80'>{item.school}</p>
					<p className='mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-neutral-500'>
						<MapPin className='size-3' />
						{item.location}
					</p>
				</div>
				{item.gpa && <GpaRing value={item.gpa.value} of={item.gpa.of} />}
			</div>

			{item.gpa && <p className='relative mt-2 font-mono text-xs text-neutral-500'>{item.gpa.label}</p>}

			<div className='relative mt-5 flex flex-wrap gap-2'>
				{item.badges?.map((b) => (
					<span
						key={b}
						className='inline-flex items-center gap-1.5 rounded-full border border-amber-300/25 bg-amber-300/[0.06] px-3 py-1 text-xs text-amber-100'
					>
						{active ? <Sparkles className='size-3.5 text-amber-300' /> : <Award className='size-3.5 text-amber-300' />}
						{b}
					</span>
				))}
			</div>
			{item.note && <p className='relative mt-3 text-sm text-neutral-400'>{item.note}</p>}

			{item.coursework && (
				<div className='relative mt-5'>
					<p className='mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-600'>
						<BookOpen className='size-3' />
						coursework
					</p>
					<div className='flex flex-wrap gap-1.5'>
						{item.coursework.map((c) => (
							<span key={c} className='rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-neutral-400'>
								{c}
							</span>
						))}
					</div>
				</div>
			)}

			{/* programme progress */}
			<div className='relative mt-auto pt-7'>
				<div className='mb-1.5 flex justify-between font-mono text-[10px] text-neutral-500'>
					<span>{item.period.split('–')[0].trim()}</span>
					<span className={active ? 'text-sky-300' : 'text-amber-200'}>{active ? `${progress}% complete` : 'completed ✓'}</span>
					<span>{item.period.split('–')[1].trim()}</span>
				</div>
				<div className='h-1.5 overflow-hidden rounded-full bg-white/[0.06]'>
					<motion.div
						initial={{ width: 0 }}
						whileInView={{ width: `${progress}%` }}
						viewport={{ once: true }}
						transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
						className={cn(
							'h-full rounded-full',
							active ? 'bg-gradient-to-r from-sky-500 to-sky-300' : 'bg-gradient-to-r from-sky-400 to-amber-300',
						)}
						style={active ? { boxShadow: `0 0 12px ${ACCENT}` } : undefined}
					/>
				</div>
			</div>
		</motion.article>
	)
}

const EducationSection = () => (
	<div className='relative z-10 mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2'>
		{education.map((item, i) => (
			<DegreeCard key={item.id} item={item} i={i} />
		))}
	</div>
)

export default EducationSection
