import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Work from '../components/Work'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Certificates from '../components/Certificates'
import Footer from '../components/Footer'
import { useReveal } from '../hooks'
import { scrollTo, ScrollTrigger } from '../motion'

const sections = {
  '/about': 'about',
  '/project': 'work',
  '/experience': 'experience',
  '/skill': 'skills',
  '/certificate': 'certificates',
  '/contact': 'contact'
}

const Home = () => {
  const { pathname } = useLocation()
  useReveal('home')

  useEffect(() => {
    document.title = 'Ayushi Punde – Data Analyst | Python, SQL, Power BI, Applied AI'
    const id = sections[pathname.toLowerCase()]
    const t = setTimeout(() => {
      ScrollTrigger.refresh()
      const el = id && document.getElementById(id)
      if (el) scrollTo(el, true)
    }, 60)
    return () => clearTimeout(t)
  }, [pathname])

  return (
    <>
      <Navbar />
      <main id='main'>
        <Hero play />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Certificates />
      </main>
      <Footer />
    </>
  )
}

export default Home
