import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Calendar, CheckCircle } from 'lucide-react'
import { timelineData } from '../data/portfolioData'

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 border-t border-slate-100 dark:border-slate-900">
      {/* Section Header */}
      <div className="mb-16">
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-center mb-4 text-slate-900 dark:text-white">
          Experience & <span className="text-[#A78BFA]">Education.</span>
        </h2>
        <p className="text-slate-500 dark:text-[#9CA3AF] text-center max-w-md mx-auto">
          My chronological background in academic programs, backend software engineering tracks, and frontend roles.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Central Vertical Line (fades out at top and bottom) */}
        <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-transparent via-slate-200 to-transparent dark:via-slate-800/80 pointer-events-none" />

        <div className="space-y-12">
          {timelineData.map((item, idx) => {
            const isLeft = idx % 2 === 0
            const isWork = item.type === 'work'

            return (
              <div 
                key={idx} 
                className={`relative flex flex-col md:flex-row items-stretch ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Interactive Node (Circle on the line) */}
                <div 
                  className="absolute left-8 md:left-1/2 transform -translate-y-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-[#13121A] border-4 border-[#A78BFA] z-20 shadow-[0_0_10px_rgba(167,139,250,0.5)] transition-all duration-300 group-hover:scale-125" 
                  style={{ top: '28px' }} 
                />

                {/* Card Container Wrapper */}
                <div className={`w-full md:w-1/2 pl-16 ${
                  isLeft ? 'md:pl-5 md:pr-16' : 'md:pl-16 md:pr-5'
                }`}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="group relative p-6 rounded-2xl border border-slate-200/50 dark:border-slate-850/80 bg-white dark:bg-[#13121A]/70 hover:border-[#A78BFA]/35 hover:shadow-[0_0_25px_rgba(167,139,250,0.08)] transition-all duration-300"
                  >
                    {/* Floating Date Tag & Type Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      {/* Date Badge */}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#A78BFA]/10 border border-[#A78BFA]/20 text-[#A78BFA] text-[10px] font-bold">
                        <Calendar size={10} />
                        {item.year}
                      </span>

                      {/* Type Badge */}
                      <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isWork 
                          ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20' 
                          : 'bg-violet-500/10 text-violet-600 dark:text-[#C4B5FD] border border-violet-500/20'
                      }`}>
                        {isWork ? 'Work Experience' : 'Education'}
                      </span>
                    </div>

                    {/* Content Section */}
                    <div className="flex items-start space-x-3.5">
                      {/* Icon */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-inner transition-transform duration-300 group-hover:scale-110 ${
                        isWork 
                          ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' 
                          : 'bg-violet-500/10 text-violet-600 dark:text-[#C4B5FD]'
                      }`}>
                        {isWork ? <Briefcase size={18} /> : <GraduationCap size={18} />}
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <h3 className="font-display font-extrabold text-lg leading-snug text-slate-900 dark:text-[#F5F3FF] group-hover:text-[#A78BFA] transition-colors duration-300">
                          {item.role}
                        </h3>
                        <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.company}
                        </h4>

                        {/* Details Bullet List */}
                        <div className="mt-4">
                          {item.details ? (
                            <ul className="space-y-2.5">
                              {item.details.map((detail, dIdx) => (
                                <li key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-650 dark:text-[#9CA3AF] leading-relaxed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] mt-1.5 flex-shrink-0" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-xs sm:text-sm text-slate-650 dark:text-[#9CA3AF] leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Empty Spacer Column for layout centering on desktop */}
                <div className="hidden md:block w-1/2" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
