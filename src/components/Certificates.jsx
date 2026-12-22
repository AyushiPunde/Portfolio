import React from 'react'
import { FiArrowUpRight, FiAward } from 'react-icons/fi'
import { featuredCert, certs } from '../data'

const allCerts = [
  { title: featuredCert.title, issuer: featuredCert.issuer, tag: 'Data Engineering', link: featuredCert.link },
  { title: certs[0].title, issuer: certs[0].issuer, tag: 'Cloud' },
  { title: certs[1].title, issuer: certs[1].issuer, tag: 'Generative AI' },
  { title: certs[2].title, issuer: certs[2].issuer, tag: 'Big Data' },
  { title: certs[3].title, issuer: certs[3].issuer, tag: 'Analytics' }
]

const Certificates = () => {
  return (
    <section id='certificates' className='wrap py-24 sm:py-32'>
      <div className='flex items-end justify-between gap-6 mb-14'>
        <div>
          <p className='font-mono text-sm text-accent mb-6'>05 / Certifications</p>
          <h2 className='text-[clamp(3rem,7vw,6.5rem)] font-display font-semibold tracking-[-0.04em] leading-[0.95]'>
            Certificates<span className='text-accent'>.</span>
          </h2>
        </div>
        <span className='hidden sm:block label'>5 verified credentials</span>
      </div>

      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-4'>
        {allCerts.map((c, i) => (
          <article key={c.title} className='reveal rounded-[1.5rem] border border-line bg-card/60 p-6 flex flex-col justify-between hover:border-accent/60 transition-colors duration-300'>
            <div>
              <div className='flex items-center justify-between gap-3'>
                <span className='w-10 h-10 rounded-xl bg-bg border border-line grid place-items-center text-accent'>
                  <FiAward />
                </span>
                <span className='tag text-xs'>{c.tag}</span>
              </div>
              <h3 className='mt-5 font-display text-xl sm:text-2xl font-semibold tracking-tight leading-snug'>{c.title}</h3>
            </div>
            <div className='mt-6 pt-4 border-t border-line flex items-center justify-between gap-2 font-mono text-xs text-muted'>
              <span>{c.issuer}</span>
              {c.link ? (
                <a href={c.link} target='_blank' rel='noreferrer' className='text-accent hover:underline inline-flex items-center gap-1'>
                  Verify <FiArrowUpRight />
                </a>
              ) : (
                <span>0{i + 1} / 05</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Certificates
