import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Projects from '@/pages/Projects'
import Experience from '@/pages/Experience'
import Skills from '@/pages/Skills'
import Contact from '@/pages/Contact'
import Blog from '@/pages/Blog'
import NotFound from '@/pages/NotFound'
import { BLOG_OPEN } from '@/config/features'

const AppRoutes = () => (
	<Routes>
		<Route path='/' element={<Home />} />
		<Route path='/about' element={<About />} />
		<Route path='/projects' element={<Projects />} />
		<Route path='/experience' element={<Experience />} />
		<Route path='/contact' element={<Contact />} />
		<Route path='/skills' element={<Skills />} />
		{/* While the blog is closed (BLOG_OPEN in config/features.js) visitors are
		    sent home with a "coming soon" toast. */}
		<Route
			path='/blog'
			element={BLOG_OPEN ? <Blog /> : <Navigate to='/' replace state={{ blogSoon: true }} />}
		/>
		{/* old URL */}
		<Route path='/logbook' element={<Navigate to='/blog' replace />} />
		<Route path='*' element={<NotFound />} />
	</Routes>
)

export default AppRoutes
