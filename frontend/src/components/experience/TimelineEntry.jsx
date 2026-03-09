import React, { useRef } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { PlusIcon, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import Highlight from '@/components/experience/Highlight'
import { LANES, shortHash } from '@/components/experience/lanes'

// Geometry of the graph column (px). Keep in sync with RAIL_X in the page.
export const RAIL_X = 12
const LANE_GAP = 24
const DOT_Y = 30

/* ---------------------------------------------------------------- graph -- */

const GraphCell = ({ lane, head }) => {
	const cfg = LANES[lane]
	const x = RAIL_X + cfg.offset * LANE_GAP
	const branched = cfg.offset > 0

	return (
		<div className='relative w-12 shrink-0 self-stretch sm:w-14' aria-hidden='true'>
			{branched && (
				<>
					{/* fork off the main rail */}
					<svg className='absolute left-0 top-0' width='48' height={DOT_Y} fill='none'>
						<motion.path
							d={`M${RAIL_X} 0 C${RAIL_X} ${DOT_Y * 0.7}, ${x} ${DOT_Y * 0.3}, ${x} ${DOT_Y}`}
							stroke={cfg.stroke}
							strokeOpacity='0.6'
							strokeWidth='2'
							initial={{ pathLength: 0 }}
							whileInView={{ pathLength: 1 }}
							viewport={{ once: true, margin: '-80px' }}
							transition={{ duration: 0.6, ease: 'easeOut' }}
						/>
					</svg>
					{/* the branch itself */}
					<div
						className={cn('absolute bottom-8 border-l-2 border-dashed', cfg.edge)}
						style={{ left: x - 1, top: DOT_Y }}
					/>
					{/* merge back into the rail */}
					<svg className='absolute bottom-0 left-0' width='48' height='32' fill='none'>
						<path
							d={`M${x} 0 C${x} 20, ${RAIL_X} 12, ${RAIL_X} 32`}
							stroke={cfg.stroke}
							strokeOpacity='0.35'
							strokeWidth='2'
							strokeDasharray='4 4'
						/>
					</svg>
				</>
			)}

			{/* commit dot */}
			<span className='absolute -translate-x-1/2 -translate-y-1/2' style={{ left: x, top: DOT_Y }}>
				{head && (
					<span className={cn('absolute inset-0 animate-ping rounded-full', cfg.ring)} />
				)}
				<motion.span
					className={cn('relative block size-3.5 rounded-full border-2 shadow-[0_0_0_4px_black]', cfg.dot)}
					initial={{ scale: 0 }}
					whileInView={{ scale: 1 }}
					viewport={{ once: true, margin: '-80px' }}
					transition={{ type: 'spring', stiffness: 400, damping: 18 }}
				/>
			</span>
		</div>
	)
}

/* ----------------------------------------------------------------- card -- */

const Corner = ({ className }) => (
	<PlusIcon className={cn('absolute z-10 size-4 text-neutral-700', className)} strokeWidth={1.5} />
)

const StackChips = ({ stack }) =>
	stack?.length ? (
		<ul className='mt-4 flex flex-wrap gap-1.5'>
			{stack.map((tech) => (
				<li
					key={tech}
					className='rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-neutral-300'
				>
					{tech}
				</li>
			))}
		</ul>
	) : null

// Bullets styled as lines added in a git diff
const DiffList = ({ items, lane }) => (
	<ul className='mt-4 space-y-2.5'>
		{items.map((item) => (
			<li key={item} className='flex gap-3 text-sm leading-relaxed text-neutral-400 sm:text-[15px]'>
				<span className={cn('select-none pt-px font-mono font-bold', LANES[lane].text)}>+</span>
				<span>
					<Highlight text={item} />
				</span>
			</li>
		))}
	</ul>
)

const Client = ({ client, lane }) => (
	<div className={cn('mt-6 border-l-2 pl-4 sm:pl-5', LANES[lane].edge)}>
		<div className='flex flex-wrap items-baseline gap-x-3 gap-y-1'>
			<h4 className='font-mono text-sm font-semibold text-neutral-100'>
				<span className='text-neutral-600'>↳ </span>
				{client.name}
			</h4>
			<span className='text-xs text-neutral-500'>{client.note}</span>
		</div>
		{client.links?.length > 0 && (
			<div className='mt-1.5 flex flex-wrap gap-x-4 gap-y-1'>
				{client.links.map((link) => (
					<a
						key={link.href}
						href={link.href}
						target='_blank'
						rel='noopener noreferrer'
						className='group/link inline-flex items-center gap-0.5 font-mono text-xs text-neutral-400 transition-colors hover:text-white'
					>
						{link.label}
						<ArrowUpRight className='size-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5' />
					</a>
				))}
			</div>
		)}
		<StackChips stack={client.stack} />
		<DiffList items={client.bullets} lane={lane} />
	</div>
)

const CommitCard = ({ entry }) => {
	const ref = useRef(null)
	const cfg = LANES[entry.lane]
	const branchName = entry.kind === 'project' ? `feature/${entry.id}` : `${cfg.label}/${entry.id}`

	// Spotlight that follows the cursor
	const handleMove = (e) => {
		const rect = ref.current.getBoundingClientRect()
		ref.current.style.setProperty('--x', `${e.clientX - rect.left}px`)
		ref.current.style.setProperty('--y', `${e.clientY - rect.top}px`)
	}

	return (
		<motion.article
			ref={ref}
			onMouseMove={handleMove}
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-80px' }}
			transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
			className='group relative min-w-0 flex-1 rounded-xl border border-neutral-800 bg-black/50 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-neutral-700 sm:p-7'
			style={{ '--glow': cfg.glow }}
		>
			<Corner className='-left-2 -top-2' />
			<Corner className='-right-2 -top-2' />
			<Corner className='-bottom-2 -left-2' />
			<Corner className='-bottom-2 -right-2' />

			<div
				className='pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100'
				style={{
					background:
						'radial-gradient(420px circle at var(--x, 50%) var(--y, 0%), var(--glow), transparent 70%)',
				}}
			/>

			<div className='relative'>
				{/* git log --decorate style header */}
				<p className='flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs'>
					<span className='text-amber-300/80'>{shortHash(entry.id + entry.period)}</span>
					{entry.head ? (
						<span className='rounded border border-sky-400/30 bg-sky-400/10 px-1.5 py-px text-sky-300'>
							HEAD <span className='text-neutral-500'>→</span>{' '}
							<span className='text-emerald-300'>main</span>
						</span>
					) : (
						<span className={cn('rounded border px-1.5 py-px', cfg.tag)}>{branchName}</span>
					)}
					<span className='text-neutral-500'>
						{entry.period}
						{entry.location && <> · {entry.location}</>}
					</span>
				</p>

				<h3 className='mt-3 bg-gradient-to-b from-neutral-100 to-neutral-400 bg-clip-text text-xl font-bold text-transparent sm:text-2xl'>
					{entry.title}
				</h3>
				<p className='mt-1 text-sm text-neutral-400 sm:text-base'>{entry.org}</p>

				<StackChips stack={entry.stack} />
				{entry.bullets && <DiffList items={entry.bullets} lane={entry.lane} />}
				{entry.clients?.map((client) => (
					<Client key={client.name} client={client} lane={entry.lane} />
				))}
			</div>
		</motion.article>
	)
}

/* ---------------------------------------------------------------- entry -- */

const TimelineEntry = ({ entry }) => (
	<li className='relative flex gap-3 pb-16 sm:gap-5'>
		<GraphCell lane={entry.lane} head={entry.head} />
		<CommitCard entry={entry} />
	</li>
)

export default TimelineEntry
