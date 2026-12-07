import { useEffect, useState } from 'react'
import { HiOutlineMenuAlt4, HiX } from 'react-icons/hi'
import { profile } from '../data/portfolioData'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Logo({ className = '' }) {
  return (
    <span className={`font-display font-bold tracking-[-0.02em] ${className}`}>
      marwa<span className="text-lavender-mid">.</span>
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-12" aria-label="Main">
        <a href="#top" aria-label={`${profile.first} ${profile.last}, back to top`} className="text-xl text-ink">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative text-ink after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-lavender-mid after:transition-all after:duration-300 hover:text-violet hover:after:w-full">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`${import.meta.env.BASE_URL}${profile.cv}`}
          download
          className="hidden min-h-11 items-center rounded-full border-[1.5px] border-ink px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-paper md:inline-flex"
        >
          Download CV
        </a>

        <button
          type="button"
          className="rounded-full border-[1.5px] border-ink p-2.5 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX size={20} /> : <HiOutlineMenuAlt4 size={20} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="px-5 pb-8 md:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-2 font-display text-4xl font-bold tracking-[-0.03em] text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`${import.meta.env.BASE_URL}${profile.cv}`}
            download
            className="mt-6 inline-flex min-h-11 items-center rounded-full border-[1.5px] border-ink px-5 text-sm font-semibold"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  )
}
