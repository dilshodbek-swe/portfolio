import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Projects from '@/pages/Projects'
import Experience from '@/pages/Experience'
import Skills from '@/pages/Skills'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'

const AppRoutes = () => (
	<Routes>
		<Route path='/' element={<Home />} />
		<Route path='/about' element={<About />} />
		<Route path='/projects' element={<Projects />} />
		<Route path='/experience' element={<Experience />} />
		<Route path='/contact' element={<Contact />} />
		<Route path='/skills' element={<Skills />} />
		{/* Blog is closed for now: send visitors home with a "coming soon" toast.
		    To reopen, import Logbook from '@/pages/Logbook' and render it here. */}
		<Route path='/logbook' element={<Navigate to='/' replace state={{ blogSoon: true }} />} />
		<Route path='*' element={<NotFound />} />
	</Routes>
)

export default AppRoutes
