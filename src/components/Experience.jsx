import { useRef, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { useInView } from '../hooks/motion'
import { experience } from '../data/portfolioData'

export default function Experience() {
  const [sel, setSel] = useState(0)
  const btnRefs = useRef([])
  const [ref, inView] = useInView({ threshold: 0.15 })
  const cur = experience[sel]
  const last = experience.length - 1
  const fill = Math.round((sel / Math.max(1, last)) * 88) + 6

  const onKey = (e, i) => {
    let next = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = Math.min(last, i + 1)
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = Math.max(0, i - 1)
    if (next === null) return
    e.preventDefault()
    setSel(next)
    btnRefs.current[next]?.focus()
  }

  return (
    <section id="experience" ref={ref} className={`scroll-mt-20 bg-paper pb-24 sm:pb-32 ${inView ? 'is-in' : ''}`} aria-labelledby="experience-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-12">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <h2 id="experience-title" className="font-display text-[clamp(2rem,10vw,3rem)] sm:text-[clamp(3rem,6vw,5.75rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
            Experience
          </h2>
          <p className="max-w-[24rem] text-[17px] leading-[1.45] text-graphite">Pick a role on the timeline to see what I did there.</p>
        </div>

        <div className="mt-14 flex flex-wrap items-start gap-10">
          {/* Timeline */}
          <div className="reveal relative min-w-0 flex-[1_1_340px] pl-[34px]" style={{ '--d': '0.1s' }}>
            <span aria-hidden="true" className="absolute bottom-2.5 left-[9px] top-2.5 w-0.5 bg-line" />
            <span
              aria-hidden="true"
              className="absolute left-[9px] top-2.5 w-0.5 bg-lavender-mid transition-[height] duration-700 ease-[var(--ease-out-expo)]"
              style={{ height: `${fill}%` }}
            />
            <ol className="flex flex-col gap-3">
              {experience.map((job, i) => {
                const on = i === sel
                return (
                  <li key={job.role + job.period} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-[22px] size-[18px] rounded-full border-2 transition-colors duration-300"
                      style={{ background: i <= sel ? 'var(--color-lavender-mid)' : '#fff', borderColor: i <= sel ? 'var(--color-violet)' : '#C9C5D3' }}
                    />
                    <button
                      ref={(el) => (btnRefs.current[i] = el)}
                      type="button"
                      aria-pressed={on}
                      aria-controls="experience-panel"
                      onClick={() => setSel(i)}
                      onKeyDown={(e) => onKey(e, i)}
                      className={`w-full rounded-2xl border-[1.5px] px-5 py-4 text-left transition-[background-color,border-color,transform] duration-300 ${
                        on ? 'translate-x-2.5 border-ink bg-lavender' : 'border-line bg-paper hover:border-lavender-mid'
                      }`}
                    >
                      <span className="block font-mono text-xs text-graphite">{job.period}</span>
                      <span className="mt-1.5 block font-display text-[22px] font-bold tracking-[-0.02em]">{job.company}</span>
                      <span className="mt-0.5 block text-sm text-[#3B3842]">{job.role}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Details */}
          <div className="reveal min-w-0 flex-[1.7_1_560px]" style={{ '--d': '0.2s' }}>
            <article
              key={sel}
              id="experience-panel"
              aria-live="polite"
              className="swap-in rounded-3xl border-[1.5px] border-ink bg-mist p-5 shadow-[10px_10px_0_var(--color-lavender)] sm:p-10"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <span className="font-mono text-[13px] text-violet">{cur.period}</span>
                <span className="rounded-full bg-ink px-3 py-1 text-[13px] text-white">{cur.place}</span>
              </div>
              <h3 className="mt-4 font-display text-[clamp(1.6rem,8vw,2rem)] sm:text-[clamp(2rem,3.4vw,2.75rem)] font-extrabold leading-none tracking-[-0.035em]">{cur.role}</h3>
              <p className="mt-2.5 text-[19px] font-semibold text-violet">
                {cur.link ? (
                  <a href={cur.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    {cur.company} <FiArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  cur.company
                )}
              </p>
              <p className="mt-4 text-lg leading-[1.5]">{cur.intro}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {cur.points.map((pt) => (
                  <li key={pt} className="rounded-[14px] border border-line bg-paper px-4 py-3.5 text-[15px] leading-[1.45]">
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
