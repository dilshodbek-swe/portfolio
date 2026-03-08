import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import EnterScreen from '@/components/intro/EnterScreen'
import Loader from '@/components/intro/Loader'
import AppRoutes from '@/routes/AppRoutes'
import { warmUpServer } from '@/services/api'

const VISITED_KEY = 'alreadyVisited'
const BOT_PATTERN = /bot|crawl|spider|slurp|bing/i

function App() {
	const [started, setStarted] = useState(false)
	const [showLoader, setShowLoader] = useState(false)
	const [initialCheckDone, setInitialCheckDone] = useState(false)

	// Show the intro screen only to first-time human visitors on the home page
	useEffect(() => {
		const isBot = BOT_PATTERN.test(navigator.userAgent)
		const isHome = window.location.pathname === '/'
		const alreadyVisited = sessionStorage.getItem(VISITED_KEY)

		setStarted(isBot || !isHome || Boolean(alreadyVisited))
		setInitialCheckDone(true)
	}, [])

	// Wake the backend early so the logbook loads faster later
	useEffect(() => {
		warmUpServer().catch((err) => console.error('Backend warm-up failed:', err))
	}, [])

	const handleStart = () => {
		sessionStorage.setItem(VISITED_KEY, 'true')
		setStarted(true)
		setShowLoader(true)
	}

	if (!initialCheckDone) return null

	if (!started) return <EnterScreen onEnter={handleStart} />

	if (showLoader) return <Loader onComplete={() => setShowLoader(false)} />

	return (
		<Router>
			<div className='bg-white dark:bg-black'>
				<Navbar />
				<AppRoutes />
				<Footer />
				<SpeedInsights />
			</div>
		</Router>
	)
}

export default App
