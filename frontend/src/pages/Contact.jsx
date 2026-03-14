import React, { useEffect, useRef, useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { ArrowUpRight, Check, Loader2, MapPin, RotateCcw, Send } from 'lucide-react'
import emailjs from 'emailjs-com'
import { cn } from '@/lib/utils'
import { EMAILJS } from '@/config/env'
import { socials } from '@/data/socials'
import { summary } from '@/data/experience'

const TOPICS = ['Freelance project', 'Full-time role', 'Collaboration', 'Just saying hi']
const MAX_MESSAGE = 1000

const fadeUp = {
	hidden: { opacity: 0, y: 24 },
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
	}),
}

/** Live local time in Budapest. */
const useLocalTime = () => {
	const format = () =>
		new Intl.DateTimeFormat('en-GB', {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			timeZone: 'Europe/Budapest',
		}).format(new Date())

	const [time, setTime] = useState(format)
	useEffect(() => {
		const id = setInterval(() => setTime(format()), 1000)
		return () => clearInterval(id)
	}, [])
	return time
}

/* ------------------------------------------------------------ left side -- */

const Intro = () => {
	const time = useLocalTime()

	return (
		<div>
			<motion.p variants={fadeUp} initial='hidden' animate='show' className='font-mono text-xs text-neutral-500 sm:text-sm'>
				<span className='text-emerald-400'>~/contact</span>
				<span className='text-neutral-600'> $ </span>
				<span className='text-neutral-300'>
					<Typewriter words={['./say-hello.sh']} typeSpeed={60} cursor cursorStyle='▌' />
				</span>
			</motion.p>

			<motion.h1
				variants={fadeUp}
				initial='hidden'
				animate='show'
				custom={1}
				className='py-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl'
			>
				<span className='bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text text-transparent'>Let&apos;s</span>{' '}
				<span className='bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent'>talk.</span>
			</motion.h1>

			<motion.p variants={fadeUp} initial='hidden' animate='show' custom={2} className='max-w-md text-lg leading-relaxed text-neutral-400'>
				Have a project in mind, a role to fill, or just want to say hi? Drop a message — it lands straight in my inbox.
			</motion.p>

			{/* status card */}
			<motion.div
				variants={fadeUp}
				initial='hidden'
				animate='show'
				custom={3}
				className='mt-8 grid max-w-md grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] font-mono text-xs'
			>
				<div className='border-r border-white/10 p-4'>
					<p className='text-neutral-600'>local time</p>
					<p className='mt-1 text-lg tabular-nums text-neutral-100'>{time}</p>
					<p className='mt-1 inline-flex items-center gap-1 text-neutral-500'>
						<MapPin className='size-3' />
						{summary.location}
					</p>
				</div>
				<div className='p-4'>
					<p className='text-neutral-600'>status</p>
					<p className='mt-1 inline-flex items-center gap-2 text-lg text-emerald-300'>
						<span className='relative flex size-2'>
							<span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60' />
							<span className='relative inline-flex size-2 rounded-full bg-emerald-400' />
						</span>
						open
					</p>
					<p className='mt-1 text-neutral-500'>{summary.availability}</p>
				</div>
			</motion.div>

			{/* socials */}
			<motion.div variants={fadeUp} initial='hidden' animate='show' custom={4} className='mt-8'>
				<p className='mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600'>
					<span className='text-sky-400'>#</span> or find me on
				</p>
				<div className='flex flex-wrap gap-2'>
					{socials.map((s) => {
						const Icon = s.icon
						return (
							<a
								key={s.label}
								href={s.href}
								target='_blank'
								rel='noreferrer'
								className='group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 text-sm text-neutral-400 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05] hover:text-white'
							>
								<Icon className={cn('size-4 transition-colors', s.hover)} />
								{s.label}
								<ArrowUpRight className='size-3 opacity-40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100' />
							</a>
						)
					})}
				</div>
			</motion.div>
		</div>
	)
}

/* ----------------------------------------------------------- right side -- */

const Line = ({ n, children, className }) => (
	<div className={cn('flex gap-4', className)}>
		<span className='w-5 shrink-0 select-none text-right text-neutral-700'>{n}</span>
		<div className='min-w-0 flex-1'>{children}</div>
	</div>
)

const fieldClass =
	'w-full rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 font-sans text-sm text-neutral-100 placeholder-neutral-600 outline-none transition-all duration-200 focus:border-sky-400/50 focus:bg-sky-400/[0.03] focus:shadow-[0_0_0_4px_rgba(56,189,248,0.08)]'

const Key = ({ htmlFor, children }) => (
	<label htmlFor={htmlFor} className='mb-1.5 block cursor-pointer'>
		<span className='text-sky-300'>{children}</span>
		<span className='text-neutral-500'>:</span>
	</label>
)

const Composer = () => {
	const [form, setForm] = useState({ name: '', email: '', message: '' })
	const [topic, setTopic] = useState(TOPICS[0])
	const [state, setState] = useState('idle') // idle | sending | sent | error

	const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

	const handleSubmit = (e) => {
		e.preventDefault()
		setState('sending')

		emailjs
			.send(
				EMAILJS.serviceId,
				EMAILJS.templateId,
				{ ...form, topic, message: `[${topic}]\n\n${form.message}` },
				EMAILJS.publicKey,
			)
			.then(() => {
				setState('sent')
				setForm({ name: '', email: '', message: '' })
			})
			.catch((err) => {
				console.error('EmailJS error:', err)
				setState('error')
			})
	}

	return (
		<motion.div variants={fadeUp} initial='hidden' animate='show' custom={2} className='relative'>
			{/* glow behind the window */}
			<div className='pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-sky-500/15 via-transparent to-emerald-500/10 blur-2xl' />

			<div className='relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/80 shadow-2xl shadow-black backdrop-blur-xl'>
				<div className='absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent' />

				{/* title bar */}
				<div className='flex items-center gap-2 border-b border-white/[0.06] px-4 py-3'>
					<span className='size-3 rounded-full bg-[#ff5f57]' />
					<span className='size-3 rounded-full bg-[#febc2e]' />
					<span className='size-3 rounded-full bg-[#28c840]' />
					<span className='ml-3 font-mono text-xs text-neutral-500'>new-message.ts</span>
					<span className='ml-auto font-mono text-[10px] text-neutral-600'>
						{state === 'sending' ? 'sending…' : state === 'sent' ? 'delivered ✓' : 'unsaved ●'}
					</span>
				</div>

				<AnimatePresence mode='wait'>
					{state === 'sent' ? (
						<motion.div
							key='sent'
							initial={{ opacity: 0, scale: 0.96 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
							className='flex min-h-[30rem] flex-col items-center justify-center px-6 py-14 text-center'
						>
							<motion.span
								initial={{ scale: 0, rotate: -90 }}
								animate={{ scale: 1, rotate: 0 }}
								transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
								className='relative grid size-16 place-items-center rounded-full bg-emerald-400/10 ring-1 ring-emerald-400/40'
							>
								<span className='absolute inset-0 animate-ping rounded-full bg-emerald-400/20 [animation-iteration-count:2]' />
								<Check className='size-7 text-emerald-300' />
							</motion.span>
							<p className='mt-6 font-mono text-xs text-emerald-400'>200 OK · message delivered</p>
							<h2 className='mt-2 text-2xl font-bold text-neutral-100'>Thanks for reaching out!</h2>
							<p className='mt-2 max-w-xs text-sm text-neutral-500'>
								I&apos;ll read it soon and get back to you by email.
							</p>
							<button
								type='button'
								onClick={() => setState('idle')}
								className='mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-xs text-neutral-400 transition-colors hover:border-white/25 hover:text-white'
							>
								<RotateCcw className='size-3.5' />
								send another
							</button>
						</motion.div>
					) : (
						<motion.form
							key='form'
							onSubmit={handleSubmit}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className='space-y-3 p-4 font-mono text-[13px] sm:p-6'
						>
							<Line n={1}>
								<span className='text-violet-400'>const</span> <span className='text-neutral-100'>message</span>{' '}
								<span className='text-neutral-500'>=</span> <span className='text-neutral-400'>{'{'}</span>
							</Line>

							<Line n={2} className='pl-4'>
								<p className='mb-1.5'>
									<span className='text-sky-300'>topic</span>
									<span className='text-neutral-500'>:</span>
								</p>
								<div className='flex flex-wrap gap-1.5' role='radiogroup' aria-label='Topic'>
									{TOPICS.map((t) => (
										<button
											key={t}
											type='button'
											role='radio'
											aria-checked={topic === t}
											onClick={() => setTopic(t)}
											className={cn(
												'relative cursor-pointer rounded-full px-3 py-1 font-sans text-xs transition-colors',
												topic === t ? 'text-black' : 'text-neutral-400 ring-1 ring-white/10 hover:text-white',
											)}
										>
											{topic === t && (
												<motion.span
													layoutId='topic-pill'
													transition={{ type: 'spring', stiffness: 420, damping: 34 }}
													className='absolute inset-0 rounded-full bg-gradient-to-r from-sky-300 to-emerald-300'
												/>
											)}
											<span className='relative'>{t}</span>
										</button>
									))}
								</div>
							</Line>

							<Line n={3} className='pl-4'>
								<Key htmlFor='contact-name'>name</Key>
								<input
									id='contact-name'
									name='name'
									type='text'
									required
									autoComplete='name'
									placeholder='"Jane Doe"'
									value={form.name}
									onChange={update('name')}
									className={fieldClass}
								/>
							</Line>

							<Line n={4} className='pl-4'>
								<Key htmlFor='contact-email'>email</Key>
								<input
									id='contact-email'
									name='email'
									type='email'
									required
									autoComplete='email'
									pattern='^[a-zA-Z0-9._%+-]+@gmail\.com$'
									title='Please use a Gmail address'
									placeholder='"you@gmail.com"'
									value={form.email}
									onChange={update('email')}
									className={fieldClass}
								/>
							</Line>

							<Line n={5} className='pl-4'>
								<Key htmlFor='contact-message'>body</Key>
								<textarea
									id='contact-message'
									name='message'
									required
									rows={5}
									maxLength={MAX_MESSAGE}
									placeholder="`Hi Dilshodbek, I'd love to…`"
									value={form.message}
									onChange={update('message')}
									className={cn(fieldClass, 'resize-none leading-6')}
								/>
								<p
									className={cn(
										'mt-1 text-right text-[10px] tabular-nums',
										form.message.length > MAX_MESSAGE * 0.9 ? 'text-amber-400' : 'text-neutral-600',
									)}
								>
									{form.message.length}/{MAX_MESSAGE}
								</p>
							</Line>

							<Line n={6}>
								<span className='text-neutral-400'>{'}'}</span>
							</Line>

							<div className='flex flex-col-reverse items-stretch gap-3 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center sm:justify-between'>
								<AnimatePresence>
									{state === 'error' && (
										<motion.p
											role='alert'
											initial={{ opacity: 0, x: -6 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0 }}
											className='text-xs text-red-400'
										>
											<span className='text-red-500'>Error:</span> couldn&apos;t send. Try again later.
										</motion.p>
									)}
								</AnimatePresence>

								<button
									type='submit'
									disabled={state === 'sending'}
									className='group relative ml-auto inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-5 py-2.5 font-mono text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03] disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100'
								>
									<span className='absolute inset-0 -translate-x-full bg-gradient-to-r from-sky-300 to-emerald-300 transition-transform duration-500 ease-out group-hover:translate-x-0' />
									<span className='relative'>{state === 'sending' ? 'sending…' : 'send(message)'}</span>
									{state === 'sending' ? (
										<Loader2 className='relative size-4 animate-spin' />
									) : (
										<Send className='relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
									)}
								</button>
							</div>
						</motion.form>
					)}
				</AnimatePresence>
			</div>
		</motion.div>
	)
}

/* ----------------------------------------------------------------- page -- */

const Contact = () => {
	const ref = useRef(null)

	const handleMove = (e) => {
		const r = ref.current.getBoundingClientRect()
		ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
		ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
	}

	return (
		<MotionConfig reducedMotion='user'>
			<section
				ref={ref}
				onMouseMove={handleMove}
				className='relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-black px-4 py-16 sm:px-8 sm:py-24'
			>
				{/* dot grid with a cursor spotlight */}
				<div className='absolute inset-0 [background-image:radial-gradient(#262626_1px,transparent_1px)] [background-size:20px_20px]' />
				<div
					className='absolute inset-0 [background-image:radial-gradient(#737373_1px,transparent_1px)] [background-size:20px_20px]'
					style={{
						maskImage: 'radial-gradient(200px circle at var(--mx, 70%) var(--my, 40%), black, transparent)',
						WebkitMaskImage: 'radial-gradient(200px circle at var(--mx, 70%) var(--my, 40%), black, transparent)',
					}}
				/>
				<div className='pointer-events-none absolute inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]' />

				<div className='relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16'>
					<Intro />
					<Composer />
				</div>
			</section>
		</MotionConfig>
	)
}

export default Contact
