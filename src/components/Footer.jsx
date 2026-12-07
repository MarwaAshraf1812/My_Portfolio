import CairoClock from './CairoClock'
import { useInView } from '../hooks/motion'
import { profile } from '../data/portfolioData'

const cell = 'flex items-center border-b border-line py-4 font-mono text-[12px] uppercase tracking-[0.04em] text-ink'

export default function Footer() {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const year = new Date().getFullYear()

  return (
    <footer id="contact" ref={ref} className={`scroll-mt-20 overflow-hidden bg-paper pt-24 sm:pt-32 ${inView ? 'is-in' : ''}`}>
      <div className="mx-auto max-w-[1320px] px-5 text-center sm:px-12">
        <p className="reveal text-[15px] text-graphite">(Contact)</p>
        <h2 className="reveal mx-auto mt-5 max-w-4xl font-display text-[clamp(2.6rem,6.4vw,6rem)] font-extrabold leading-[0.92] tracking-[-0.05em]" style={{ '--d': '0.1s' }}>
          Have an idea? <span className="text-violet">Let&rsquo;s build it.</span>
        </h2>
        <p className="reveal mx-auto mt-6 max-w-md text-[17px] text-graphite" style={{ '--d': '0.2s' }}>
          Full-time roles, freelance projects, or a second pair of eyes on your code.
        </p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3" style={{ '--d': '0.3s' }}>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-[60px] items-center rounded-full bg-ink px-10 text-[13px] font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-300 hover:bg-lavender hover:text-ink"
          >
            Start a project
          </a>
          <a
            href={`${import.meta.env.BASE_URL}${profile.cv}`}
            download
            className="inline-flex min-h-[60px] items-center rounded-full border-[1.5px] border-ink px-10 text-[13px] font-semibold uppercase tracking-[0.04em] text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Link grid */}
      <div className="mx-auto mt-24 max-w-[1320px] px-5 sm:px-12">
        <div className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
          <a className={`${cell} hover:text-violet`} href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className={`${cell} hover:text-violet sm:justify-center`} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className={`${cell} hover:text-violet sm:justify-center`} href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className={`${cell} justify-end hover:text-violet`} href={`mailto:${profile.email}`}>Email</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3">
          <a className={`${cell} normal-case hover:text-violet`} href={`mailto:${profile.email}`}>{profile.email}</a>
          <span className={`${cell} text-graphite sm:justify-center`}>
            All rights reserved {profile.first} {profile.last} &copy;{year}
          </span>
          <CairoClock className={`${cell} sm:justify-end`} />
        </div>
      </div>

      {/* Giant wordmark painted with a slowly drifting lavender gradient */}
      <p aria-hidden="true" className="wordmark mt-8 select-none whitespace-nowrap text-center leading-[0.8]">
        <span className="font-display text-[10.4vw] font-extrabold uppercase tracking-[-0.06em]">{profile.first}</span>{' '}
        <span className="pr-[0.08em] font-serif text-[11.6vw] italic tracking-[-0.03em]">{profile.last}</span>
      </p>
    </footer>
  )
}
