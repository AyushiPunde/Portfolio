import React, { useEffect, useRef } from 'react'
import { FiArrowLeft, FiArrowUpRight, FiDownload, FiMail, FiPhone, FiEye } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { GoLink } from '../components/Transition'
import { cv, pdf, email, phone, location, linkedin, github } from '../data'
import { useReveal } from '../hooks'
import { gsap, reduced } from '../motion'

const Block = ({ title, children }) => (
  <section className='reveal py-10 border-t border-line'>
    <h2 className='label mb-6'>{title}</h2>
    {children}
  </section>
)

const Resume = () => {
  const root = useRef(null)
  useReveal('resume')

  useEffect(() => {
    document.title = 'Resume | Ayushi Punde'
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.r-title > span > span', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.08, delay: 0.2 })
      gsap.from('.r-fade', { opacity: 0, y: 30, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 0.5 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root}>
      <Navbar />
      <main id='main'>
        <header className='wrap pt-32 sm:pt-48 pb-14'>
          <GoLink to='/' label='Home' className='r-fade inline-flex items-center gap-2 label hover:text-fg transition-colors mb-8'>
            <FiArrowLeft /> Back to home
          </GoLink>
          <h1 className='r-title font-display text-[clamp(3.2rem,10vw,9rem)] font-semibold tracking-[-0.045em] leading-[0.9]'>
            <span className='word-mask mr-[0.2em]'><span>Ayushi</span></span>
            <span className='word-mask'><span>Punde<span className='text-accent'>.</span></span></span>
          </h1>
          <p className='r-fade mt-6 text-xl sm:text-3xl text-muted'>Aspiring Data Analyst • {location}</p>
          <div className='r-fade mt-12 flex flex-wrap gap-3 print:hidden'>
            <a href={pdf} download='Ayushi_Punde_Data_Analyst_Resume.pdf' className='pill-accent'><FiDownload /> Download PDF</a>
            <a href={pdf} target='_blank' rel='noreferrer' className='pill'><FiEye /> Preview PDF</a>
          </div>
        </header>

        <div className='wrap pb-24 grid lg:grid-cols-[0.42fr_1fr] gap-x-20'>
          <aside className='lg:sticky lg:top-28 self-start'>
            <Block title='Contact'>
              <ul className='space-y-3 text-lg'>
                <li><a href={`mailto:${email}`} className='inline-flex items-center gap-3 hover:text-accent'><FiMail className='text-muted' />{email}</a></li>
                <li><a href={`tel:${phone}`} className='inline-flex items-center gap-3 hover:text-accent'><FiPhone className='text-muted' />{phone}</a></li>
                <li><a href={linkedin} target='_blank' rel='noreferrer' className='hover:text-accent'>LinkedIn</a></li>
                <li><a href={github} target='_blank' rel='noreferrer' className='hover:text-accent'>GitHub</a></li>
              </ul>
            </Block>
            <Block title='Skills'>
              <dl className='space-y-5'>
                {cv.skills.map(([group, list]) => (
                  <div key={group}>
                    <dt className='font-display text-lg font-semibold'>{group}</dt>
                    <dd className='mt-1 text-muted leading-relaxed'>{list}</dd>
                  </div>
                ))}
              </dl>
            </Block>
            <Block title='Certifications'>
              <ul className='space-y-3'>
                {cv.certifications.map(([name, issuer]) => (
                  <li key={name} className='flex justify-between gap-4'><span>{name}</span><span className='text-muted shrink-0'>{issuer}</span></li>
                ))}
              </ul>
            </Block>
            <Block title='Additional Info'>
              <p className='text-muted'><strong className='text-fg'>Languages:</strong> {cv.languages.join(', ')}</p>
              <p className='mt-2 text-muted'><strong className='text-fg'>Extracurricular:</strong> {cv.extracurricular}</p>
            </Block>
          </aside>

          <div>
            <Block title='Professional Summary'>
              <p className='text-xl sm:text-2xl leading-[1.45]'>{cv.summary}</p>
            </Block>
            <Block title='Projects'>
              <ol className='space-y-12'>
                {cv.projects.map(p => (
                  <li key={p.name}>
                    <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
                      <h3 className='font-display text-2xl sm:text-3xl font-semibold'>{p.name}</h3>
                      <span className='text-sm text-muted'>{p.tech}</span>
                    </div>
                    <ul className='mt-5 space-y-3 text-lg leading-relaxed'>
                      {p.bullets.map(b => <li key={b} className='flex gap-4'><span className='mt-3 w-1.5 h-1.5 shrink-0 rounded-full bg-accent' />{b}</li>)}
                    </ul>
                    <GoLink to={`/work/${p.slug}`} label={p.name} className='mt-5 inline-flex items-center gap-2 font-medium border-b border-fg/30 pb-0.5 hover:text-accent hover:border-accent transition-colors print:hidden'>Read the case study <FiArrowUpRight /></GoLink>
                  </li>
                ))}
              </ol>
            </Block>
            <Block title='Education'>
              <ol className='space-y-8'>
                {cv.education.map(ed => (
                  <li key={ed.org}>
                    <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
                      <h3 className='font-display text-xl sm:text-2xl font-semibold'>{ed.degree}</h3>
                      <span className='font-mono text-sm text-muted'>{ed.dates}</span>
                    </div>
                    <p className='mt-1 text-lg text-muted'>{ed.org}</p>
                  </li>
                ))}
              </ol>
            </Block>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Resume
