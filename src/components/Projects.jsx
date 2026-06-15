import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ArrowUpRight, Code } from 'lucide-react'
import { projectsData } from '../data/portfolioData'

const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} style={{ width: props.size || 24, height: props.size || 24 }}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

export default function Projects() {
  const [projectFilter, setProjectFilter] = useState('Latest')

  const filteredProjects = projectsData.filter(project => {
    if (projectFilter === 'Latest') {
      const latestProjects = ['Noor', 'Naqla AI', 'Personal Finance Tracker'];
      return latestProjects.includes(project.title);
    }
    return project.category.includes(projectFilter);
  });

  return (
    <section id="projects" className="py-20 border-t border-slate-100 dark:border-slate-900">
      {/* Section Header */}
      <div className="mb-12">
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-center mb-4 text-slate-900 dark:text-white">
          What I've <span className="text-[#A78BFA]">Built.</span>
        </h2>
        <p className="text-slate-500 dark:text-[#9CA3AF] text-center max-w-md mx-auto">
          An overview of key platforms designed to showcase architecture, integrations, and user interfaces.
        </p>
      </div>

      {/* Premium Sliding Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {['Latest', 'AI', 'Full-Stack', 'Backend', 'Frontend'].map(filter => {
          const isActive = projectFilter === filter
          return (
            <button
              key={filter}
              onClick={() => setProjectFilter(filter)}
              className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                isActive 
                  ? 'text-[#0D0D0F]' 
                  : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-[#F5F3FF]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-[#A78BFA] rounded-full shadow-lg shadow-[#A78BFA]/20"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          )
        })}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className={`grid gap-6 w-full ${
          filteredProjects.length === 1
            ? 'grid-cols-1 max-w-[380px] mx-auto'
            : filteredProjects.length === 2
              ? 'grid-cols-1 md:grid-cols-2 max-w-[784px] mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group flex flex-col p-4 rounded-2xl border border-slate-200/50 dark:border-slate-850 bg-white dark:bg-[#13121A]/70 hover:border-[#A78BFA]/40 hover:shadow-[0_0_30px_rgba(167,139,250,0.1)] transition-all duration-300 overflow-hidden mx-auto w-full max-w-[380px] hover:-translate-y-1"
            >
              {/* Card Thumbnail / Header */}
              <div className="w-full h-44 rounded-xl overflow-hidden mb-4 bg-slate-100 dark:bg-[#1A1825] relative border border-slate-200/30 dark:border-slate-800/80">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:blur-[2px] group-hover:brightness-75"
                  loading="lazy"
                />
                
                {/* Actions Hover Overlay */}
                <div className="absolute inset-0 bg-[#0D0D0F]/50 md:bg-gradient-to-t md:from-[#0D0D0F]/90 md:via-[#0D0D0F]/40 md:to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-11 h-11 rounded-full bg-[#13121A]/90 border border-[#A78BFA]/30 flex items-center justify-center text-[#EDE9FE] hover:bg-[#A78BFA] hover:text-[#0D0D0F] hover:border-transparent transition-all shadow-md transform translate-y-0 md:translate-y-3 md:group-hover:translate-y-0 transition-transform duration-300"
                    aria-label="GitHub Repository"
                  >
                    <Github size={18} />
                  </a>
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-11 h-11 rounded-full bg-[#13121A]/90 border border-[#A78BFA]/30 flex items-center justify-center text-[#EDE9FE] hover:bg-[#A78BFA] hover:text-[#0D0D0F] hover:border-transparent transition-all shadow-md transform translate-y-0 md:translate-y-3 md:group-hover:translate-y-0 transition-transform duration-300 delay-75"
                    aria-label="Live Demo Link"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-[#A78BFA] transition-colors duration-300">
                      {project.title}
                    </h3>
                    {/* Performance Metric Badge */}
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-1 whitespace-nowrap flex-shrink-0 ml-2">
                      <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span>
                      {project.metric}
                    </span>
                  </div>

                  <p className="text-[10px] font-bold text-[#8B5CF6] dark:text-[#A78BFA] mb-3 tracking-wider uppercase">
                    {project.tag}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-[#9CA3AF] mb-5 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Card Tags / Foot */}
                <div className="pt-3 border-t border-slate-200/50 dark:border-slate-800/40">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="text-[10px] font-semibold text-slate-600 dark:text-violet-200 bg-slate-100 dark:bg-[#1A1825]/90 border border-slate-200/50 dark:border-slate-850 px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* GitHub Call to Action */}
      <div className="mt-12 flex justify-center">
        <a
          href="https://github.com/MarwaAshraf1812"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-[#A78BFA] text-[#A78BFA] hover:bg-[#A78BFA] hover:text-[#0D0D0F] font-bold rounded-xl transition-all shadow-lg shadow-[#A78BFA]/10 hover:shadow-[#A78BFA]/30 cursor-pointer"
        >
          <span>View More Projects on GitHub</span>
          <Github size={18} />
        </a>
      </div>
    </section>
  )
}
