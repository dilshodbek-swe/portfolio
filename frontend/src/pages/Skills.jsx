import React, { useCallback, useEffect, useRef, useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { Music2, Volume2, VolumeX } from 'lucide-react'
import { cn } from '@/lib/utils'
import { blackKeys, categories, noteLabel, noteSrc, skills, whiteKeys } from '@/data/skills'

const SOUND_KEY = 'skills-sound'

const fadeUp = {
	hidden: { opacity: 0, y: 24 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	}),
}

/* ---------------------------------------------------------------- sound -- */

/** Plays piano notes and remembers which one is currently lit. */
const usePiano = () => {
	const [soundOn, setSoundOn] = useState(() => localStorage.getItem(SOUND_KEY) !== 'off')
	const [lit, setLit] = useState(null) // { note, from }
	const cache = useRef({})
	const timer = useRef(null)

	useEffect(() => {
		localStorage.setItem(SOUND_KEY, soundOn ? 'on' : 'off')
	}, [soundOn])

	useEffect(() => () => clearTimeout(timer.current), [])

	const play = useCallback(
		(note, from) => {
			setLit({ note, from })
			clearTimeout(timer.current)
			timer.current = setTimeout(() => setLit(null), 450)

			if (!soundOn) return
			if (!cache.current[note]) cache.current[note] = new Audio(noteSrc(note))
			// clone so quick repeats overlap instead of cutting each other off
			const audio = cache.current[note].cloneNode()
			audio.volume = 0.6
			// browsers reject play() until the user has interacted with the page
			audio.play().catch(() => {})
		},
		[soundOn],
	)

	return { soundOn, setSoundOn, lit, play }
}

/* --------------------------------------------------------------- header -- */

const Header = ({ soundOn, onToggle }) => (
	<header className='flex flex-col gap-8 md:flex-row md:items-end md:justify-between'>
		<div>
			<motion.p variants={fadeUp} initial='hidden' animate='show' className='font-mono text-xs text-neutral-500 sm:text-sm'>
				<span className='text-emerald-400'>~/skills</span>
				<span className='text-neutral-600'> $ </span>
				<span className='text-neutral-300'>
					<Typewriter words={['ls --stack --with-sound']} typeSpeed={50} cursor cursorStyle='▌' />
				</span>
			</motion.p>
			<motion.h1
				variants={fadeUp}
				initial='hidden'
				animate='show'
				custom={1}
				className='py-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl'
			>
				<span className='bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text text-transparent'>Tools in my</span>
				<br />
				<span className='bg-gradient-to-r from-sky-300 via-violet-300 to-emerald-300 bg-clip-text text-transparent'>
					arsenal.
				</span>
			</motion.h1>
			<motion.p variants={fadeUp} initial='hidden' animate='show' custom={2} className='max-w-lg text-lg leading-relaxed text-neutral-400'>
				Every tool plays a note.{' '}
				<span className='hidden sm:inline'>Hover over them</span>
				<span className='sm:hidden'>Tap them</span> — or play the keys below — and compose something.
			</motion.p>
		</div>

		<motion.button
			variants={fadeUp}
			initial='hidden'
			animate='show'
			custom={3}
			type='button'
			onClick={onToggle}
			aria-pressed={soundOn}
			className={cn(
				'inline-flex cursor-pointer items-center gap-2 self-start rounded-full border px-4 py-2 font-mono text-xs transition-colors md:self-auto',
				soundOn
					? 'border-emerald-400/30 bg-emerald-400/[0.06] text-emerald-300'
					: 'border-white/10 text-neutral-500 hover:text-neutral-300',
			)}
		>
			{soundOn ? <Volume2 className='size-4' /> : <VolumeX className='size-4' />}
			sound: {soundOn ? 'on' : 'off'}
			{soundOn && (
				<span className='flex h-3 items-end gap-px'>
					{[0, 1, 2].map((i) => (
						<motion.span
							key={i}
							animate={{ height: ['30%', '100%', '50%', '80%', '30%'] }}
							transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
							className='w-0.5 rounded-full bg-emerald-300'
						/>
					))}
				</span>
			)}
		</motion.button>
	</header>
)

/* ----------------------------------------------------------------- tabs -- */

const Tabs = ({ active, onChange }) => (
	<div className='flex flex-wrap items-center gap-3'>
		<div className='flex flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1'>
			{categories.map((c) => {
				const count = c.id === 'all' ? skills.length : skills.filter((s) => s.category === c.id).length
				return (
					<button
						key={c.id}
						type='button'
						onClick={() => onChange(c.id)}
						className={cn(
							'relative cursor-pointer rounded-full px-3.5 py-1.5 text-sm transition-colors',
							active === c.id ? 'text-white' : 'text-neutral-500 hover:text-neutral-200',
						)}
					>
						{active === c.id && (
							<motion.span
								layoutId='skills-tab'
								transition={{ type: 'spring', stiffness: 420, damping: 34 }}
								className='absolute inset-0 rounded-full bg-gradient-to-b from-neutral-700/80 to-neutral-900 ring-1 ring-white/15'
							/>
						)}
						<span className='relative'>
							{c.label} <span className='font-mono text-[10px] text-neutral-500'>{count}</span>
						</span>
					</button>
				)
			})}
		</div>
	</div>
)

/* ----------------------------------------------------------------- card -- */

const SkillCard = ({ skill, lit, onPlay }) => {
	const Icon = skill.icon

	return (
		<motion.button
			layout
			type='button'
			initial={{ opacity: 0, scale: 0.85 }}
			animate={{ opacity: 1, scale: 1 }}
			exit={{ opacity: 0, scale: 0.85 }}
			transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
			whileTap={{ scale: 0.94, y: 2 }}
			onPointerEnter={(e) => e.pointerType === 'mouse' && onPlay()}
			onPointerDown={(e) => e.pointerType !== 'mouse' && onPlay()}
			onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPlay()}
			aria-label={`${skill.name} — plays ${noteLabel(skill.note)}`}
			style={{ '--c': skill.color }}
			className={cn(
				'group relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border bg-neutral-950 transition-[border-color,transform] duration-300 hover:-translate-y-1',
				lit ? 'border-[color:var(--c)]' : 'border-white/[0.08] hover:border-white/20',
			)}
		>
			{/* brand-coloured glow */}
			<span
				className={cn(
					'pointer-events-none absolute inset-0 transition-opacity duration-300',
					lit ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
				)}
				style={{ background: `radial-gradient(circle at 50% 35%, ${skill.color}33, transparent 70%)` }}
			/>
			{/* ripple when the note plays */}
			<AnimatePresence>
				{lit && (
					<motion.span
						initial={{ scale: 0.4, opacity: 0.7 }}
						animate={{ scale: 2.2, opacity: 0 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.6, ease: 'easeOut' }}
						className='pointer-events-none absolute left-1/2 top-[40%] size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2'
						style={{ borderColor: skill.color }}
					/>
				)}
			</AnimatePresence>

			<span className='absolute right-2 top-2 font-mono text-[9px] text-neutral-600 opacity-0 transition-opacity group-hover:opacity-100'>
				♪ {noteLabel(skill.note)}
			</span>

			<Icon
				className={cn(
					'relative size-9 transition-all duration-300 group-hover:scale-110 sm:size-10',
					lit ? 'scale-110 text-[color:var(--c)]' : 'text-neutral-300 group-hover:text-[color:var(--c)]',
				)}
			/>
			<span className='relative px-1 text-center text-xs font-medium text-neutral-500 transition-colors group-hover:text-neutral-200'>
				{skill.name}
			</span>
		</motion.button>
	)
}

/* ------------------------------------------------------------- keyboard -- */

const Keyboard = ({ lit, onPlay }) => (
	<div className='mx-auto w-full max-w-xl'>
		<p className='mb-4 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600'>
			<Music2 className='size-3.5 text-sky-400' />
			free play
		</p>
		<div className='relative flex h-36 select-none gap-1 rounded-2xl border border-white/10 bg-neutral-950 p-2 shadow-[inset_0_2px_12px_rgba(0,0,0,0.8)]'>
			{whiteKeys.map((note) => {
				const on = lit?.note === note
				return (
					<button
						key={note}
						type='button'
						onPointerDown={() => onPlay(note)}
						onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPlay(note)}
						aria-label={`Play ${noteLabel(note)}`}
						className={cn(
							'relative flex flex-1 cursor-pointer items-end justify-center rounded-b-lg rounded-t-sm pb-2 font-mono text-[10px] transition-all duration-150',
							on
								? 'translate-y-0.5 bg-gradient-to-b from-sky-200 to-emerald-200 text-neutral-700 shadow-[0_0_24px_rgba(56,189,248,0.5)]'
								: 'bg-gradient-to-b from-neutral-200 to-neutral-400 text-neutral-500 hover:from-white',
						)}
					>
						{noteLabel(note)}
					</button>
				)
			})}
			{blackKeys.map(({ note, after }) => {
				const on = lit?.note === note
				const i = whiteKeys.indexOf(after) + 1
				return (
					<button
						key={note}
						type='button'
						onPointerDown={() => onPlay(note)}
						onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPlay(note)}
						aria-label={`Play ${noteLabel(note)}`}
						className={cn(
							'absolute top-2 z-10 h-[58%] w-[9%] -translate-x-1/2 cursor-pointer rounded-b-md transition-all duration-150',
							on ? 'bg-gradient-to-b from-sky-500 to-emerald-600 shadow-[0_0_20px_rgba(56,189,248,0.6)]' : 'bg-gradient-to-b from-neutral-700 to-neutral-950 ring-1 ring-black',
						)}
						style={{ left: `calc(0.5rem + (100% - 1rem) * ${i} / ${whiteKeys.length})` }}
					/>
				)
			})}
		</div>
	</div>
)

/* ----------------------------------------------------------------- page -- */

const Skills = () => {
	const [category, setCategory] = useState('all')
	const { soundOn, setSoundOn, lit, play } = usePiano()

	const visible = category === 'all' ? skills : skills.filter((s) => s.category === category)

	return (
		<MotionConfig reducedMotion='user'>
			<section className='relative w-full overflow-hidden bg-black px-4 py-16 sm:px-8 sm:py-24'>
				<div className='absolute inset-0 [background-image:radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]' />
				<div className='pointer-events-none absolute right-0 top-10 size-96 rounded-full bg-violet-500/[0.06] blur-3xl' />
				<div className='pointer-events-none absolute left-0 top-1/2 size-96 rounded-full bg-sky-500/[0.05] blur-3xl' />

				<div className='relative z-10 mx-auto max-w-6xl'>
					<Header soundOn={soundOn} onToggle={() => setSoundOn((v) => !v)} />

					<motion.div variants={fadeUp} initial='hidden' animate='show' custom={4} className='mt-12'>
						<Tabs active={category} onChange={setCategory} />
					</motion.div>

					<motion.div layout className='mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8'>
						<AnimatePresence mode='popLayout'>
							{visible.map((s) => (
								<SkillCard
									key={s.name}
									skill={s}
									// light every card sharing the note when it comes from the keyboard
									lit={lit && (lit.from === s.name || (lit.from === 'keys' && lit.note === s.note))}
									onPlay={() => play(s.note, s.name)}
								/>
							))}
						</AnimatePresence>
					</motion.div>

					<motion.div variants={fadeUp} initial='hidden' animate='show' custom={5} className='mt-20'>
						<Keyboard lit={lit} onPlay={(note) => play(note, 'keys')} />
					</motion.div>
				</div>
			</section>
		</MotionConfig>
	)
}

export default Skills
