import React, { useEffect, useRef } from 'react'
import { experience, cv } from '../data'
import { gsap, whenIdle } from '../motion'

const Experience = () => {
  const root = useRef(null)

  useEffect(() => whenIdle(root, () => {
    gsap.from('.edu-row', { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.edu-list', start: 'top 85%' } })
  }), [])

  return (
    <section id='experience' ref={root} className='wrap py-24 sm:py-32'>
      <div className='flex items-end justify-between gap-6 mb-12'>
        <div>
          <p className='font-mono text-sm text-accent mb-6'>03 / Education</p>
          <h2 className='text-[clamp(3rem,7vw,6.5rem)] font-display font-semibold tracking-[-0.04em] leading-[0.95]'>
            Education<span className='text-accent'>.</span>
          </h2>
        </div>
        <span className='hidden sm:block label'>Academic ledger</span>
      </div>

      {/* Minimalist Editorial Rows */}
      <ol className='edu-list border-t border-line'>
        {experience.map(e => (
          <li
            key={e.org}
            className='edu-row group py-7 sm:py-8 border-b border-line grid md:grid-cols-[11rem_1fr_0.9fr] gap-2 md:gap-8 items-baseline hover:bg-card/30 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors'
          >
            <span className='font-mono text-xs sm:text-sm text-accent'>{e.dates}</span>
            <div>
              <h3 className='font-display text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-accent transition-colors'>
                {e.role}
              </h3>
              {e.score && <p className='mt-1 font-mono text-sm text-fg/80'>{e.score}</p>}
            </div>
            <p className='text-sm sm:text-base text-muted md:text-right'>{e.org}</p>
          </li>
        ))}
      </ol>

      <div className='mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted'>
        <p><span className='font-mono text-xs text-accent mr-3'>EXTRACURRICULAR</span>{cv.extracurricular}</p>
        <div className='flex flex-wrap gap-2'>
          {cv.languages.map(lang => <span key={lang} className='tag text-xs'>{lang}</span>)}
        </div>
      </div>
    </section>
  )
}

export default Experience
