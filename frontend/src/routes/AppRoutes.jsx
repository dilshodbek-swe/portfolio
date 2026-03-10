import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Projects from '@/pages/Projects'
import Experience from '@/pages/Experience'
import Skills from '@/pages/Skills'
import Contact from '@/pages/Contact'
import Logbook from '@/pages/Logbook'
import NotFound from '@/pages/NotFound'

const AppRoutes = () => (
	<Routes>
		<Route path='/' element={<Home />} />
		<Route path='/about' element={<About />} />
		<Route path='/projects' element={<Projects />} />
		<Route path='/experience' element={<Experience />} />
		<Route path='/contact' element={<Contact />} />
		<Route path='/skills' element={<Skills />} />
		<Route path='/logbook' element={<Logbook />} />
		<Route path='*' element={<NotFound />} />
	</Routes>
)

export default AppRoutes
