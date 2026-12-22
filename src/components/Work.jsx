import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi'
import { GoLink } from './Transition'
import { projects, otherProjects } from '../data'
import { gsap, stopScroll, whenIdle } from '../motion'

const tracks = ['All', 'BI & SQL', 'AI & ML']

const Gallery = ({ shots, start, onClose }) => {
  const [i, setI] = useState(start)
  const close = useRef(null)
  useEffect(() => {
    close.current.focus()
    stopScroll(true)
    const key = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI(n => (n + 1) % shots.length)
      if (e.key === 'ArrowLeft') setI(n => (n - 1 + shots.length) % shots.length)
    }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      stopScroll(false)
    }
  }, [shots.length, onClose])
  const [src, , caption] = shots[i]
  const step = d => e => { e.stopPropagation(); setI(n => (n + d + shots.length) % shots.length) }
  return (
    <div role='dialog' aria-modal='true' aria-label={caption} onClick={onClose} className='fixed inset-0 z-[90] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-3 sm:p-8 text-white'>
      <img src={src} alt={caption} onClick={e => e.stopPropagation()} className='w-auto h-auto max-w-[min(94vw,1200px)] max-h-[78vh] object-contain rounded-lg bg-[#0F141B]' />
      <div onClick={e => e.stopPropagation()} className='flex items-center gap-4 text-sm'>
        {shots.length > 1 && <button onClick={step(-1)} aria-label='Previous image' className='w-11 h-11 rounded-full border border-white/25 grid place-items-center hover:bg-white hover:text-black'><FiChevronLeft /></button>}
        <p className='text-center'><span className='font-mono text-white/60'>{i + 1} / {shots.length}</span> <span className='ml-2'>{caption}</span></p>
        {shots.length > 1 && <button onClick={step(1)} aria-label='Next image' className='w-11 h-11 rounded-full border border-white/25 grid place-items-center hover:bg-white hover:text-black'><FiChevronRight /></button>}
      </div>
      <button ref={close} onClick={onClose} aria-label='Close' className='absolute top-5 right-5 w-14 h-14 rounded-full bg-accent text-ink grid place-items-center text-xl'><FiX /></button>
    </div>
  )
}

const Work = () => {
  const root = useRef(null)
  const [track, setTrack] = useState('All')
  const [open, setOpen] = useState(null)
  const closeGallery = useCallback(() => setOpen(null), [])

  const filtered = useMemo(
    () => (track === 'All' ? projects : projects.filter(p => p.track === track)),
    [track]
  )

  useEffect(() => whenIdle(root, () => {
    gsap.from('.work-title > span > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.work-title', start: 'top 85%' } })
    gsap.from('.proj-card', { y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.proj-grid', start: 'top 85%' } })
  }), [])

  return (
    <section id='work' ref={root} className='wrap py-24 sm:py-32'>
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10 sm:mb-12'>
        <div>
          <p className='font-mono text-sm text-accent mb-6'>02 / Projects</p>
          <h2 className='work-title text-[clamp(3.2rem,8vw,7rem)] font-display font-semibold tracking-[-0.04em] leading-[0.92]'>
            <span className='word-mask'><span>Selected</span></span>{' '}
            <span className='word-mask'><span>work<span className='text-accent'>.</span></span></span>
          </h2>
        </div>
        <div className='flex flex-wrap items-center gap-2' role='group' aria-label='Filter projects by track'>
          {tracks.map(t => (
            <button
              key={t}
              onClick={() => setTrack(t)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                track === t
                  ? 'bg-accent text-ink font-semibold'
                  : 'border border-line text-muted hover:text-fg hover:border-fg/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className='proj-grid grid md:grid-cols-2 gap-6'>
        {filtered.map((p, i) => (
          <article key={p.slug} className='proj-card rounded-[1.5rem] border border-line bg-card/70 p-5 sm:p-6 flex flex-col hover:border-accent/60 transition-colors duration-300'>
            <button
              onClick={() => setOpen({ shots: p.shots, start: 0 })}
              aria-label={`Preview ${p.title} visual`}
              className='group relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0F141B] border border-line'
            >
              <img
                src={p.cover}
                width={p.size[0]}
                height={p.size[1]}
                alt={p.title}
                loading='lazy'
                className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
              />
              <span className='absolute top-3 right-3 w-8 h-8 rounded-full bg-bg/80 backdrop-blur border border-line grid place-items-center text-xs text-fg opacity-0 group-hover:opacity-100 transition-opacity'>
                <FiMaximize2 />
              </span>
            </button>

            <div className='mt-5 flex items-center justify-between gap-2 font-mono text-xs'>
              <span className='text-accent'>{String(i + 1).padStart(2, '0')} / {p.track}</span>
              <span className='text-muted'>{p.stat}</span>
            </div>

            <h3 className='mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-tight'>{p.title}</h3>
            <p className='mt-3 text-sm sm:text-base text-muted leading-relaxed line-clamp-3'>{p.intro}</p>

            <div className='mt-5 flex flex-wrap gap-1.5'>
              {p.tools.slice(0, 4).map(t => <span key={t} className='tag text-xs'>{t}</span>)}
            </div>

            <div className='mt-auto pt-6 flex items-center gap-2.5'>
              <GoLink to={`/work/${p.slug}`} label={p.title} className='pill-accent h-11 px-5 text-sm flex-1'>
                Case study <FiArrowUpRight />
              </GoLink>
              <a href={p.links[0][1]} target='_blank' rel='noreferrer' className='pill h-11 px-4 text-sm'>
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>

      {otherProjects.length > 0 && (
        <div className='mt-24 sm:mt-32'>
          <div className='flex items-end justify-between gap-6 mb-8'>
            <h3 className='font-display text-3xl sm:text-5xl font-semibold tracking-tight'>More to explore</h3>
            <span className='hidden sm:block label'>Additional project</span>
          </div>
          <ul className='border-t border-line'>
            {otherProjects.map(p => (
              <li key={p.title} className='group relative border-b border-line py-8 sm:py-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10'>
                <img src={p.image} width={p.size[0]} height={p.size[1]} alt={p.title} loading='lazy' className='w-full sm:w-44 lg:w-52 aspect-[16/10] shrink-0 rounded-xl object-cover border border-line bg-[#0F141B] transition-transform duration-500 group-hover:scale-[1.03]' />
                <div className='flex-1 min-w-0 transition-colors duration-300 group-hover:text-accent'>
                  <GoLink to={`/work/${p.slug}`} label={p.title} className='font-display text-2xl sm:text-4xl font-semibold tracking-tight after:absolute after:inset-0'>
                    {p.title}
                  </GoLink>
                  <p className='mt-2 text-muted'>{p.description}</p>
                </div>
                <span className='hidden md:block font-mono text-xs text-muted shrink-0'>{p.tools}</span>
                <div className='relative z-10 flex gap-2 shrink-0'>
                  <GoLink to={`/work/${p.slug}`} label={p.title} className='tag hover:bg-accent hover:text-ink hover:border-accent transition-colors'>Case study <FiArrowUpRight /></GoLink>
                  <a href={p.github} target='_blank' rel='noreferrer' className='tag hover:bg-accent hover:text-ink hover:border-accent transition-colors'>GitHub <FiArrowUpRight /></a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {open && <Gallery shots={open.shots} start={open.start} onClose={closeGallery} />}
    </section>
  )
}

export default Work
