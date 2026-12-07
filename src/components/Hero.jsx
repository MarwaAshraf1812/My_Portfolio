import { useCallback, useEffect, useRef, useState } from 'react'
import { profile, skills } from '../data/portfolioData'
import { prefersReducedMotion } from '../hooks/motion'

const LINES = ['MARWA', 'ASHRAF']
const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&<>/{}'
const TOTAL = LINES.join('').length

const FINAL = LINES.join('')
const randomChar = () => POOL[Math.floor(Math.random() * POOL.length)]
const frameAt = (reveal) =>
  FINAL.split('').map((ch, i) => (i < reveal ? ch : randomChar()))

/* Letters start as random characters and settle into the name one by one. */
function useScramble() {
  const [chars, setChars] = useState(() => FINAL.split(''))
  const [done, setDone] = useState(true)
  const timer = useRef(0)

  const run = useCallback(() => {
    if (prefersReducedMotion()) return
    clearInterval(timer.current)
    let r = 0
    setDone(false)
    setChars(frameAt(0))
    timer.current = setInterval(() => {
      r += 0.34
      setChars(frameAt(r))
      if (r > TOTAL) {
        clearInterval(timer.current)
        setDone(true)
      }
    }, 45)
  }, [])

  useEffect(() => {
    const id = setTimeout(run, 0)
    return () => {
      clearTimeout(id)
      clearInterval(timer.current)
    }
  }, [run])

  return [chars, done, run]
}

export default function Hero() {
  const [chars, done, rescramble] = useScramble()
  const rootRef = useRef(null)
  const blobRef = useRef(null)
  const letterRefs = useRef([])
  const frame = useRef(0)

  // Letters near the cursor lift, tilt and turn lavender. Written straight to the DOM, no re-render.
  const onMove = (e) => {
    if (prefersReducedMotion()) return
    const { clientX, clientY } = e
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const root = rootRef.current
      if (!root) return
      const r = root.getBoundingClientRect()
      if (blobRef.current) {
        blobRef.current.style.opacity = '1'
        blobRef.current.style.transform = `translate(${clientX - r.left - 180}px, ${clientY - r.top - 180}px)`
      }
      letterRefs.current.forEach((el) => {
        if (!el) return
        const b = el.getBoundingClientRect()
        const cx = b.left + b.width / 2
        const cy = b.top + b.height / 2
        const d = Math.hypot((clientX - cx) * 0.9, clientY - cy)
        const pull = Math.max(0, 1 - d / 300)
        const rot = ((clientX - cx) / 300) * pull * -18
        el.style.transform = `translateY(${-pull * 46}px) rotate(${rot}deg)`
        el.style.color = pull > 0.45 ? '#8B78E0' : ''
      })
    })
  }

  const onLeave = () => {
    cancelAnimationFrame(frame.current)
    if (blobRef.current) blobRef.current.style.opacity = '0'
    letterRefs.current.forEach((el) => {
      if (!el) return
      el.style.transform = ''
      el.style.color = ''
    })
  }

  const ticker = [...skills, ...skills]

  return (
    <section id="top" ref={rootRef} onMouseMove={onMove} onMouseLeave={onLeave} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper">
      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 size-[360px] rounded-full bg-lilac opacity-0 mix-blend-multiply blur-[10px] transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)]"
      />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 pb-10 pt-32 sm:px-12">
        <p className="flex items-center gap-2.5 font-mono text-[13px] text-graphite">
          <span className="pulse size-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
          Full stack engineer, currently remote at IBDL Learning Group
        </p>

        <h1
          onMouseEnter={() => done && rescramble()}
          className="mt-5 cursor-default select-none font-display text-[12vw] sm:text-[min(11vw,9.5rem)] font-extrabold leading-[0.84] tracking-[-0.045em] text-ink"
        >
          <span className="sr-only">
            {profile.first} {profile.last}
          </span>
          {LINES.map((word, row) => (
            <span key={word} aria-hidden="true" className={`block whitespace-nowrap ${row === 1 ? 'pl-[6vw] sm:pl-[min(8vw,9rem)]' : ''}`}>
              {word.split('').map((_, j) => {
                const i = (row === 0 ? 0 : LINES[0].length) + j
                return (
                  <span key={i} ref={(el) => (letterRefs.current[i] = el)} className="kinetic-letter">
                    {chars[i]}
                  </span>
                )
              })}
            </span>
          ))}
        </h1>

        <div className="mt-11 flex flex-wrap items-end justify-between gap-7">
          <p className="max-w-[33rem] text-lg leading-[1.45] text-ink sm:text-xl">
            I build full stack web platforms and AI agents end to end, with{' '}
            <strong className="font-semibold">Next.js, Node.js, PostgreSQL and LangGraph</strong>, and the tests that
            keep them standing.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[52px] items-center rounded-full bg-lavender px-7 font-semibold text-ink transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-white"
            >
              Email me
            </a>
            <a
              href="#work"
              className="inline-flex min-h-[52px] items-center rounded-full bg-ink px-7 font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              See my work
            </a>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-line py-[18px]" aria-label={`Tools I use: ${skills.join(', ')}`}>
        <div className="marquee gap-12 font-display text-[22px] font-semibold text-graphite" style={{ '--speed': '45s' }} aria-hidden="true">
          {ticker.map((t, i) => (
            <span key={i} className="whitespace-nowrap">
              {t} <span className="text-lavender-mid">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
