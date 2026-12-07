import { useInView } from '../hooks/motion'
import { services } from '../data/portfolioData'
import hubImg from '../assets/FreelancersHub.jpg'
import workshopImg from '../assets/Workshop.png'
import naqlaImg from '../assets/Naqla.png'

const panelImages = [hubImg, workshopImg, naqlaImg]

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.15 })

  return (
    <section id="services" ref={ref} className={`scroll-mt-20 bg-mist pt-24 sm:pt-32 ${inView ? 'is-in' : ''}`} aria-labelledby="services-title">
      <div className="mx-auto flex max-w-[1320px] items-end justify-between gap-6 px-5 sm:px-12">
        <h2 id="services-title" className="reveal font-display text-[clamp(2.8rem,7.4vw,7rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em]">
          How I can help
        </h2>
        <span className="reveal shrink-0 font-display text-[clamp(2rem,4.6vw,4.2rem)] font-semibold leading-none" style={{ '--d': '0.15s' }} aria-hidden="true">
          (03)
        </span>
      </div>

      {/* Three tall panels, edge to edge. Hover or focus one to open it. */}
      <div className="mt-14 flex flex-col lg:h-[82vh] lg:min-h-[560px] lg:flex-row">
        {services.map((s, i) => (
          <article
            key={s.title}
            tabIndex={0}
            className="group reveal relative flex min-h-[70vh] flex-1 flex-col items-center justify-center gap-10 overflow-hidden py-12 lg:py-0 outline-none transition-[flex-grow] duration-700 ease-[var(--ease-out-expo)] focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-lavender lg:min-h-0 lg:hover:flex-[1.6] lg:focus:flex-[1.6]"
            style={{ '--d': `${i * 0.12}s` }}
          >
            <img
              src={panelImages[i]}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-110 object-cover object-top blur-[7px] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-100 group-focus:scale-100"
            />
            <div className="absolute inset-0 bg-[#6A55C9]/70 mix-blend-multiply" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/30" aria-hidden="true" />

            <div className="relative px-8 text-center text-white">
              <h3 className="font-display text-[clamp(1.7rem,2.4vw,2.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">{s.title}</h3>
              <p className="mt-3 text-[17px] text-white/85">{s.line}</p>
            </div>

            <ul className="relative w-full px-8 lg:absolute lg:inset-x-8 lg:bottom-8 lg:w-auto lg:px-0 space-y-0 text-[15px] text-white opacity-100 transition-all duration-700 ease-[var(--ease-out-expo)] lg:translate-y-6 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus:translate-y-0 lg:group-focus:opacity-100">
              {s.items.map((it) => (
                <li key={it} className="border-t border-white/30 py-2.5 font-medium">
                  {it}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
