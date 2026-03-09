import React from 'react'

// Matches stand-alone numbers such as 10%, 25+, ~3,000, 4.21 (but not the 18 in "i18next").
const NUMBER = /((?<![\w.])~?\d(?:[\d,.]*\d)?\+?%?(?!\w))/g

/** Renders text with every number emphasised, so results stand out at a glance. */
const Highlight = ({ text }) => (
	<>
		{text.split(NUMBER).map((part, i) =>
			i % 2 === 1 ? (
				<span key={i} className='font-semibold text-white'>
					{part}
				</span>
			) : (
				part
			),
		)}
	</>
)

export default Highlight
