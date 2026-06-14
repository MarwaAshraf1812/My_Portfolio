import React from 'react'
import { Mail } from 'lucide-react'
import logoImg from '../assets/logo.jpeg'

const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} style={{ width: props.size || 18, height: props.size || 18 }}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} style={{ width: props.size || 18, height: props.size || 18 }}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

export default function Footer() {
  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#timeline' }
  ]

  return (
    <footer className="border-t border-slate-200/60 dark:border-slate-850/80 bg-slate-50/80 dark:bg-[#0A0A0C]/90 backdrop-blur-md py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Segment: Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10">
          {/* Col 1: Brand Logo & Short Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 overflow-hidden shadow-inner flex-shrink-0">
                <img src={logoImg} alt="Marwa Ashraf Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-extrabold text-slate-900 dark:text-white tracking-wider text-base">
                Marwa <span className="text-[#A78BFA]">Ashraf</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-500 dark:text-[#9CA3AF] leading-relaxed max-w-sm">
              Full-Stack Software Engineer crafting reliable backend architectures, responsive user interfaces, and clean codebases.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs text-slate-500 dark:text-[#9CA3AF] hover:text-[#A78BFA] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Quick Contacts */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Connect With Me
            </h4>
            <div className="flex space-x-3">
              <a
                href="https://github.com/MarwaAshraf1812"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-[#13121A]/85 flex items-center justify-center text-slate-500 dark:text-[#9CA3AF] hover:text-[#A78BFA] hover:border-[#A78BFA]/30 hover:bg-[#A78BFA]/5 hover:-translate-y-0.5 transition-all"
                aria-label="GitHub Link"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/marwa-ashraf1/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-[#13121A]/85 flex items-center justify-center text-slate-500 dark:text-[#9CA3AF] hover:text-[#A78BFA] hover:border-[#A78BFA]/30 hover:bg-[#A78BFA]/5 hover:-translate-y-0.5 transition-all"
                aria-label="LinkedIn Link"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:marwaashrafabdullah@gmail.com"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-[#13121A]/85 flex items-center justify-center text-slate-500 dark:text-[#9CA3AF] hover:text-[#A78BFA] hover:border-[#A78BFA]/30 hover:bg-[#A78BFA]/5 hover:-translate-y-0.5 transition-all"
                aria-label="Email Address Link"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Segment: Copyright & Tech Attribution */}
        <div className="pt-6 border-t border-slate-200/50 dark:border-slate-850/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Marwa Ashraf Abdullah. All rights reserved.</p>
          <div className="flex items-center space-x-1.5">
            <span>Made With ❤️ By Marwa</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
