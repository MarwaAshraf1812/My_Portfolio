import { useRef, useState } from 'react'
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiRotateCw } from 'react-icons/fi'
import { useInView } from '../hooks/motion'
import { moreProjects, profile, projects } from '../data/portfolioData'

export default function Work() {
  const [sel, setSel] = useState(0)
  const [loads, setLoads] = useState(0)
  const tabRefs = useRef([])
  const [ref, inView] = useInView({ threshold: 0.1 })
  const cur = projects[sel]

  const pick = (i, focus = false) => {
    const next = (i + projects.length) % projects.length
    if (next !== sel) setLoads((n) => n + 1)
    setSel(next)
    if (focus) tabRefs.current[next]?.focus()
  }

  const onTabKey = (e) => {
    if (e.key === 'ArrowRight') pick(sel + 1, true)
    else if (e.key === 'ArrowLeft') pick(sel - 1, true)
    else if (e.key === 'Home') pick(0, true)
    else if (e.key === 'End') pick(projects.length - 1, true)
    else return
    e.preventDefault()
  }

  return (
    <section id="work" ref={ref} className={`scroll-mt-20 bg-paper py-24 sm:py-32 ${inView ? 'is-in' : ''}`} aria-labelledby="work-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-12">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className="font-display text-[clamp(2.25rem,12vw,3rem)] sm:text-[clamp(3rem,6vw,5.75rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
            Selected work
          </h2>
          <p className="max-w-[24rem] text-[17px] leading-[1.45] text-graphite">
            Each project opens like a tab in a browser. Switch tabs to load the next one.
          </p>
        </div>

        <div className="reveal mt-12 overflow-hidden rounded-[22px] border-[1.5px] border-ink bg-mist shadow-[10px_10px_0_var(--color-lavender)]" style={{ '--d': '0.1s' }}>
          {/* Tabs */}
          <div role="tablist" aria-label="Projects" onKeyDown={onTabKey} className="no-scrollbar flex items-end gap-1 overflow-x-auto bg-[#ECE8FA] px-3.5 pt-3">
            <span aria-hidden="true" className="flex shrink-0 gap-[7px] pb-3.5 pl-1 pr-3.5">
              <span className="size-3 rounded-full bg-coral" />
              <span className="size-3 rounded-full bg-sun" />
              <span className="size-3 rounded-full bg-pass" />
            </span>
            {projects.map((p, i) => {
              const on = i === sel
              return (
                <button
                  key={p.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`tab-${p.id}`}
                  aria-selected={on}
                  aria-controls="project-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => pick(i)}
                  className={`flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-t-xl px-[18px] text-sm font-medium text-ink transition-colors duration-200 ${
                    on ? 'bg-paper' : 'hover:bg-paper/50'
                  }`}
                >
                  <span className="size-2.5 rounded-[3px]" style={{ background: p.dot }} aria-hidden="true" />
                  {p.title}
                </button>
              )
            })}
          </div>

          {/* Address bar */}
          <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-3">
            <span className="hidden items-center gap-1 text-graphite sm:flex" aria-hidden="true">
              <FiChevronLeft size={18} />
              <FiChevronRight size={18} />
              <FiRotateCw size={15} className="ml-1" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-full bg-[#F3F1F8] px-4 py-2.5 font-mono text-sm text-ink">
              https://{cur.url}
            </span>
            <a
              href={cur.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-lavender px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
            >
              Open live <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="relative h-1 bg-paper" aria-hidden="true">
            <span key={loads} className="loadbar absolute left-0 top-0 h-1 bg-lavender-mid" />
          </div>

          {/* Page */}
          <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${cur.id}`} className="flex flex-wrap bg-paper">
            <div className="relative aspect-[16/9] min-w-0 flex-[1.6_1_560px] overflow-hidden bg-ink">
              {projects.map((p, i) => (
                <img
                  key={p.id}
                  src={p.image}
                  alt={i === sel ? `Screenshot of ${p.title}` : ''}
                  aria-hidden={i !== sel}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]"
                  style={{ opacity: i === sel ? 1 : 0, transform: i === sel ? 'scale(1)' : 'scale(1.04)', transitionDelay: i === sel ? '0.2s' : '0s' }}
                />
              ))}
            </div>

            <div key={cur.id} className="swap-in flex min-w-0 flex-[1_1_420px] flex-col gap-4 p-5 sm:p-8">
              <span className="font-mono text-[13px] text-violet">{cur.tag}</span>
              <h3 className="font-display text-[clamp(1.6rem,8vw,2.4rem)] font-extrabold leading-none tracking-[-0.035em]">{cur.title}</h3>
              <p className="text-[17px] leading-[1.5] text-[#3B3842]">{cur.summary}</p>
              <ul className="flex flex-wrap gap-2" aria-label="Built with">
                {cur.stack.map((k) => (
                  <li key={k} className="rounded-full border border-ink px-3 py-1.5 text-[13px]">
                    {k}
                  </li>
                ))}
              </ul>
              <p className="mt-1 font-display text-3xl font-bold text-violet">
                {cur.metric} <span className="font-sans text-sm font-medium text-graphite">{cur.metricLabel}</span>
              </p>
              {cur.code && (
                <a href={cur.code} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 self-start border-b border-ink pb-0.5 text-[15px] font-semibold hover:text-violet">
                  Source code <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="reveal mt-16 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ '--d': '0.2s' }}>
          <span className="font-mono text-[13px] text-graphite">Also built</span>
          {moreProjects.map((m) => (
            <a key={m.title} href={m.link} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-[16px] font-semibold text-ink hover:text-violet">
              {m.title}
              <FiArrowUpRight aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
          <a href={profile.github} target="_blank" rel="noreferrer" className="ml-auto inline-flex min-h-11 items-center rounded-full border-[1.5px] border-ink px-5 text-sm font-semibold transition-colors duration-300 hover:bg-ink hover:text-paper">
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
