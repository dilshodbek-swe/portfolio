import React, { useRef } from 'react'
import { cn } from '@/lib/utils'
import { CardSpotlight } from '@/components/ui/card-spotlight'
import { skillColors as colors, skillIcons as icons, skillSounds as audioSources } from '@/data/skills'

const Skills = () => {
	const audioRefs = useRef([])

	const playNote = index => {
		const audio = new Audio(audioSources[index])
		audioRefs.current[index] = audio
		// Browsers reject play() until the user has interacted with the page
		audio.play().catch(() => {})
	}

	return (
		<div className='relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 py-12 sm:py-20 bg-black'>
			{/* Background Grid */}
			<div
				className={cn(
					'absolute inset-0 z-0 pointer-events-none',
					'[background-size:20px_20px]',
					'[background-image:radial-gradient(#404040_1px,transparent_1px)]',
				)}
			/>

			{/* Radial Mask */}
			<div className='absolute inset-0 z-10 pointer-events-none bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]' />

			{/* Heading */}
			<h2 className='text-4xl sm:text-5xl md:text-6xl font-extrabold text-center bg-gradient-to-b from-neutral-300 to-neutral-500 bg-clip-text text-transparent z-20 mb-4 sm:mb-6'>
				Tools in My Arsenal
			</h2>

			{/* Prompts */}
			<div className='z-20 mb-6 text-lg font-semibold text-center'>
				{/* Mobile: Tap Prompt */}
				<p className='block sm:hidden bg-gradient-to-b from-neutral-300 to-neutral-500 bg-clip-text text-transparent'>
					Try tapping on the icons 🎵
				</p>

				{/* Desktop/Tablet: Hover Prompt */}
				<p className='hidden sm:block bg-gradient-to-b from-neutral-300 to-neutral-500 bg-clip-text text-transparent'>
					Hover over the icons to hear a sound 🎵
				</p>
			</div>

			{/* Icon Cards */}
			<div className='relative z-20 flex justify-center gap-3 flex-wrap max-w-5xl w-full'>
				{icons.map((icon, index) => (
					<CardSpotlight
						key={index}
						className='h-18 w-18 rounded-full flex items-center justify-center bg-black'
						color={`rgb(${colors[index][0]}, ${colors[index][1]}, ${colors[index][2]})`}
						onPointerEnter={e => e.pointerType === 'mouse' && playNote(index)}
						onPointerDown={e => e.pointerType !== 'mouse' && playNote(index)}
					>
						<div className='relative z-20'>{icon}</div>
					</CardSpotlight>
				))}
			</div>
		</div>
	)
}

export default Skills
