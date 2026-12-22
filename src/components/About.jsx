import React, { useEffect, useRef } from 'react'
import { FiArrowUpRight, FiCheckCircle, FiDatabase, FiLayers } from 'react-icons/fi'
import { GoLink } from './Transition'
import { resume, stats } from '../data'
import { useInView } from '../hooks'
import { gsap, whenIdle } from '../motion'

const text = 'Aspiring Data Analyst with a Post Graduate Diploma in Big Data Analytics (C-DAC) and hands-on experience in Python, SQL, Excel, and Power BI.'

const workflow = [
  {
    step: '01',
    title: 'Clean & Validate',
    desc: 'Audit raw CSV/JSON feeds, log schema anomalies, and standardize missing values.',
    tools: 'Python • Pandas • Excel',
    Icon: FiCheckCircle
  },
  {
    step: '02',
    title: 'Model & Query',
    desc: 'Design star schemas, write CTEs and window functions, and reconcile KPIs.',
    tools: 'MySQL • DAX • Data Modeling',
    Icon: FiDatabase
  },
  {
    step: '03',
    title: 'Visualize & Automate',
    desc: 'Build interactive dashboards and automated AI/sentiment pipelines.',
    tools: 'Power BI • Tableau • FastAPI',
    Icon: FiLayers
  }
]

const Kpi = ({ value, suffix, label }) => (
  <div className='rounded-2xl border border-line p-6'>
    <p className='font-display text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums'>{value}<span className='text-accent'>{suffix}</span></p>
    <p className='mt-2 text-muted leading-snug'>{label}</p>
  </div>
)

const About = () => {
  const root = useRef(null)
  const [kpiRef] = useInView('-10% 0px')

  useEffect(() => whenIdle(root, () => {
    gsap.from('.about-word > span', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.012, scrollTrigger: { trigger: '.about-text', start: 'top 80%' } })
    gsap.from('.about-side', { opacity: 0, y: 40, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.about-side', start: 'top 85%' } })
  }), [])

  return (
    <section id='about' ref={root} className='wrap py-24 sm:py-36'>
      <p className='font-mono text-sm text-accent mb-10'>01 / Summary</p>
      <div className='grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-start'>
        <div>
          <p className='about-text text-[clamp(1.4rem,3vw,2.8rem)] font-medium leading-[1.24] tracking-[-0.01em]'>
            <span className='sr-only'>{text}</span>
            {text.split(' ').map((w, i) => (
              <span key={i} aria-hidden='true' className='about-word word-mask'><span>{w}&nbsp;</span></span>
            ))}
          </p>
          <p className='mt-8 max-w-xl text-lg text-muted leading-relaxed'>
            Skilled in data cleaning, exploratory data analysis, and structured KPI reporting—translating raw datasets into clear Power BI dashboards, reconciled SQL models, and real-time AI insights.
          </p>
          <GoLink to={resume} label='Resume' className='pill mt-8'>Read my resume <FiArrowUpRight /></GoLink>
        </div>

        <div className='about-side rounded-[1.5rem] border border-line bg-card/70 p-6 sm:p-8'>
          <p className='font-mono text-xs text-accent mb-5'>HOW I WORK WITH DATA</p>
          <ol className='space-y-4'>
            {workflow.map(({ step, title, desc, tools, Icon }) => (
              <li key={step} className='group rounded-xl border border-line bg-bg/70 p-4 hover:border-accent/60 transition-colors'>
                <div className='flex items-start gap-3.5'>
                  <span className='w-9 h-9 shrink-0 rounded-lg bg-card border border-line grid place-items-center text-accent'>
                    <Icon />
                  </span>
                  <div className='min-w-0 flex-1'>
                    <div className='flex items-center justify-between gap-2'>
                      <h3 className='font-display text-lg font-semibold'>{title}</h3>
                      <span className='font-mono text-xs text-accent'>{step}</span>
                    </div>
                    <p className='mt-1 text-sm text-muted leading-snug'>{desc}</p>
                    <p className='mt-2 font-mono text-[11px] text-fg/75'>{tools}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div ref={kpiRef} className='mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3'>
        {stats.map(([value, suffix, label]) => <Kpi key={label} value={value} suffix={suffix} label={label} />)}
      </div>
    </section>
  )
}

export default About
