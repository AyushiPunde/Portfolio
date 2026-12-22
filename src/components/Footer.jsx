import React, { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiCopy, FiCheck, FiMail, FiLinkedin } from 'react-icons/fi'
import { GoLink } from './Transition'
import { email, github, linkedin, resume } from '../data'
import { gsap, scrollTo, whenIdle } from '../motion'

const time = () => new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })

const Footer = () => {
  const root = useRef(null)
  const [now, setNow] = useState(time)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setNow(time()), 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => whenIdle(root, () => {
    gsap.from('.cta-line > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: root.current, start: 'top 75%' } })
  }), [])

  const copy = () => navigator.clipboard.writeText(email).then(() => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, () => (window.location.href = `mailto:${email}`))

  return (
    <footer id='contact' ref={root} className='relative pt-24 sm:pt-32 pb-8 bg-card border-t border-line'>
      <div className='wrap'>
        <div className='grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-end'>
          <div>
            <p className='font-mono text-sm text-accent mb-6'>06 / Contact</p>
            <h2 className='font-display text-[clamp(2.8rem,6vw,5.2rem)] font-semibold tracking-[-0.04em] leading-[0.95]'>
              <span className='cta-line word-mask'><span>Let&apos;s work</span></span><br />
              <span className='cta-line word-mask'><span>together<span className='text-accent'>.</span></span></span>
            </h2>
            <p className='mt-6 max-w-lg text-lg text-muted leading-relaxed'>
              Open to entry-level Data Analyst and BI roles in Pune, Navi Mumbai, Mumbai, or remote. Reach out directly by email or LinkedIn.
            </p>
          </div>

          <div className='flex flex-col gap-3 max-w-md lg:ml-auto w-full'>
            <div className='flex gap-2'>
              <a href={`mailto:${email}`} className='pill-accent flex-1 justify-start'><FiMail /> {email}</a>
              <button onClick={copy} aria-label='Copy email address' className='w-14 h-14 shrink-0 rounded-full border border-line grid place-items-center hover:bg-fg hover:text-ink transition-colors'>
                {copied ? <FiCheck className='text-accent' /> : <FiCopy />}
              </button>
            </div>
            <a href={linkedin} target='_blank' rel='noreferrer' className='pill justify-start'>
              <FiLinkedin /> LinkedIn <FiArrowUpRight className='ml-auto' />
            </a>
            <GoLink to={resume} label='Resume' className='pill justify-start'>
              Read my resume <FiArrowUpRight className='ml-auto' />
            </GoLink>
            <p className='h-5 text-sm text-accent' aria-live='polite'>{copied && 'Email copied'}</p>
          </div>
        </div>

        <div className='mt-20 pt-8 border-t border-line grid grid-cols-2 md:grid-cols-4 gap-8 text-sm'>
          <div><p className='label mb-2'>Portfolio</p><p>Ayushi Punde, {new Date().getFullYear()}</p></div>
          <div><p className='label mb-2'>Local time</p><p>{now} IST, Pune</p></div>
          <div>
            <p className='label mb-2'>Links</p>
            <div className='flex flex-wrap gap-x-5 gap-y-1'>
              <a href={linkedin} target='_blank' rel='noreferrer' className='py-1 hover:text-accent'>LinkedIn</a>
              <a href={github} target='_blank' rel='noreferrer' className='py-1 hover:text-accent'>GitHub</a>
            </div>
          </div>
          <div className='md:text-right'>
            <p className='label mb-2'>Navigation</p>
            <button onClick={() => scrollTo(0)} className='py-1 hover:text-accent'>Back to top</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
