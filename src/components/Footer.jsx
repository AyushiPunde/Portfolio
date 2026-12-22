import React, { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiCopy, FiCheck, FiMail, FiLinkedin } from 'react-icons/fi'
import { GoLink } from './Transition'
import { email, github, linkedin, resume } from '../data'
import { gsap, scrollTo, whenIdle } from '../motion'

const time = () => new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })
const field = 'w-full rounded-xl border border-line bg-bg px-4 py-3.5 placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors'

const Footer = () => {
  const root = useRef(null)
  const [now, setNow] = useState(time)
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')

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

  const send = async e => {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer id='contact' ref={root} className='relative pt-24 sm:pt-32 pb-8 bg-card border-t border-line'>
      <div className='wrap'>
        <div className='grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-start'>
          <div>
            <p className='font-mono text-sm text-accent mb-6'>06 / Contact</p>
            <h2 className='font-display text-[clamp(2.8rem,6vw,5.2rem)] font-semibold tracking-[-0.04em] leading-[0.95]'>
              <span className='cta-line word-mask'><span>Let&apos;s work</span></span><br />
              <span className='cta-line word-mask'><span>together<span className='text-accent'>.</span></span></span>
            </h2>
            <p className='mt-6 max-w-md text-lg text-muted leading-relaxed'>
              Open to entry-level Data Analyst and BI roles in Pune, Navi Mumbai, Mumbai, or remote. Reach out directly by email or LinkedIn.
            </p>

            <div className='mt-8 flex flex-col gap-3 max-w-md'>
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
            </div>
            <p className='mt-3 h-5 text-sm text-accent' aria-live='polite'>{copied && 'Email copied'}</p>
          </div>

          <form onSubmit={send} className='rounded-[1.5rem] border border-line bg-bg/50 p-6 sm:p-8 space-y-4'>
            <p className='font-display text-2xl font-semibold'>Send a quick message</p>
            <input type='hidden' name='_captcha' value='false' />
            <input type='hidden' name='_template' value='table' />
            <input type='hidden' name='_subject' value='Portfolio Inquiry: Someone is trying to contact you' />
            <input type='text' name='_honey' className='hidden' tabIndex='-1' autoComplete='off' />
            <div className='grid sm:grid-cols-2 gap-4'>
              <label className='block'><span className='block mb-2 text-sm text-muted'>Your name</span><input name='name' required autoComplete='name' className={field} /></label>
              <label className='block'><span className='block mb-2 text-sm text-muted'>Your email</span><input name='email' type='email' required autoComplete='email' className={field} /></label>
            </div>
            <label className='block'><span className='block mb-2 text-sm text-muted'>Message</span><textarea name='message' rows='4' required className={`${field} resize-none`} /></label>
            <div className='flex flex-wrap items-center gap-4'>
              <button type='submit' disabled={status === 'sending'} className='pill-accent disabled:opacity-60'>
                {status === 'sending' ? 'Sending...' : 'Send message'} <FiArrowUpRight />
              </button>
              <p className='text-sm font-medium' aria-live='polite'>
                {status === 'sent' && <span className='text-accent'>Thanks, your message was sent.</span>}
                {status === 'error' && <span className='text-red-400'>That didn&apos;t go through. Please email me instead.</span>}
              </p>
            </div>
          </form>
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
