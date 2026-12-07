import { useInView, useScrollVar } from '../hooks/motion'
import { certifications, education, leadership } from '../data/portfolioData'

const statement =
  "I'm Marwa, a full stack software engineer in Cairo. I build secure web platforms and AI agents end to end, and I care about the tests that prove they work as much as the features themselves."

const highlight = new Set(['Marwa,', 'agents'])

export default function About() {
  const textRef = useScrollVar()
  const [ref, inView] = useInView({ threshold: 0.2 })
  const words = statement.split(' ')
  const n = words.length

  return (
    <section id="about" className="scroll-mt-20 bg-paper py-24 sm:py-36" aria-labelledby="about-title">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-12">
        <h2 id="about-title" className="text-center text-[15px] text-graphite">
          (About)
        </h2>

        {/* Each word darkens as the paragraph scrolls through the screen */}
        <p
          ref={textRef}
          className="mx-auto mt-8 max-w-[62rem] text-center font-display text-[clamp(1.9rem,3.8vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.035em] text-ink"
        >
          {words.map((w, i) => (
            <span
              key={i}
              className={highlight.has(w) ? 'text-violet' : ''}
              style={{ opacity: `clamp(0.14, calc((var(--p, 1) * 1.9 - 0.35) * ${n} - ${i}), 1)` }}
            >
              {w}{' '}
            </span>
          ))}
        </p>

        <div ref={ref} className={`mx-auto mt-24 grid max-w-5xl gap-10 border-t border-line pt-12 md:grid-cols-3 ${inView ? 'is-in' : ''}`}>
          <div className="reveal">
            <h3 className="font-mono text-[13px] text-graphite">Education</h3>
            <ul className="mt-5 space-y-4">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="font-semibold leading-snug">{e.title}</p>
                  <p className="text-[14px] text-graphite">
                    {e.org}, {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={{ '--d': '0.1s' }}>
            <h3 className="font-mono text-[13px] text-graphite">Leadership & teaching</h3>
            <ul className="mt-5 space-y-4">
              {leadership.map((l) => (
                <li key={l.org}>
                  <p className="font-semibold leading-snug">{l.role}</p>
                  <p className="text-[14px] text-graphite">
                    {l.org}, {l.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={{ '--d': '0.2s' }}>
            <h3 className="font-mono text-[13px] text-graphite">Certifications</h3>
            <ul className="mt-5 space-y-4">
              {certifications.map((c) => (
                <li key={c.title}>
                  {c.link ? (
                    <a href={c.link} target="_blank" rel="noreferrer" className="font-semibold leading-snug underline decoration-lavender-mid underline-offset-4 hover:text-violet">
                      {c.title}
                    </a>
                  ) : (
                    <p className="font-semibold leading-snug">{c.title}</p>
                  )}
                  <p className="text-[14px] text-graphite">{c.period}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-mono text-[13px] text-graphite">Languages</h3>
            <p className="mt-3 text-[15px]">Arabic, native. English, professional working proficiency.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
