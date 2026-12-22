import React, { useEffect, useRef } from 'react'
import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import { GoLink } from './Transition'
import { resume } from '../data'
import { gsap, reduced, scrollTo } from '../motion'

const Hero = ({ play }) => {
  const root = useRef(null)

  useEffect(() => {
    if (!play || reduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 0.1 })
      gsap.from('.hero-fade', { opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: 0.07, delay: 0.2 })
    }, root)
    return () => ctx.revert()
  }, [play])

  return (
    <section id='top' ref={root} className='relative min-h-[100svh] flex flex-col justify-between pt-32 pb-12 lg:pt-40 lg:pb-14 overflow-hidden'>
      {/* Subtle radial glow & dot-grid */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-[0.22]'
        style={{
          backgroundImage: 'radial-gradient(rgb(var(--muted) / 0.45) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, #000 35%, transparent 100%)'
        }}
      />

      <div className='wrap relative z-10 my-auto'>
        <p className='hero-fade inline-flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 rounded-full border border-line bg-card/80 font-mono text-xs sm:text-sm text-muted'>
          <span className='inline-flex items-center gap-2 text-fg font-medium'>
            <span className='w-2 h-2 rounded-full bg-accent animate-pulse' />
            Open to Data Analyst roles
          </span>
          <span className='text-line'>|</span>
          <span className='inline-flex items-center gap-1.5'>
            <FiMapPin className='text-accent' /> Pune, India
          </span>
        </p>

        <h1 className='mt-8 font-display font-semibold text-[clamp(3.8rem,11vw,10.5rem)] tracking-[-0.05em] leading-[0.88]'>
          <span className='hero-line word-mask'><span>Ayushi</span></span>{' '}
          <span className='hero-line word-mask'><span>Punde<span className='text-accent'>.</span></span></span>
        </h1>

        <div className='hero-fade mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end'>
          <p className='max-w-2xl text-xl sm:text-3xl text-muted leading-snug'>
            Aspiring <span className='text-fg font-medium'>Data Analyst</span> turning raw data into{' '}
            <span className='text-accent'>Power BI dashboards, SQL star schemas, and clear business insights</span>.
          </p>

          <div className='flex flex-wrap lg:justify-end items-center gap-3'>
            <a href='#work' onClick={e => { e.preventDefault(); scrollTo(document.getElementById('work')) }} className='pill-accent'>
              See my projects <FiArrowDown />
            </a>
            <GoLink to={resume} label='Resume' className='pill bg-card/60'>
              Read my resume <FiArrowUpRight />
            </GoLink>
          </div>
        </div>
      </div>

      <div className='wrap relative z-10 pt-10 border-t border-line/70 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted hero-fade'>
        <span>PG-DBDA (C-DAC) • B.Tech CSE</span>
        <span>Python • SQL • Excel • Power BI • Tableau • AWS</span>
      </div>
    </section>
  )
}

export default Hero
