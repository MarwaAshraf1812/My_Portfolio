import React from 'react'
import { ArrowRight, Mail, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import logoImg from '../assets/logo.png'

const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} style={{ width: props.size || 24, height: props.size || 24 }}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} style={{ width: props.size || 24, height: props.size || 24 }}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

export default function Hero() {
  return (
    <section id="home" className="relative py-10 md:py-7 flex flex-col items-center text-center max-w-4xl mx-auto">
      {/* Available for Hire Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 text-[#10B981] text-xs font-semibold uppercase tracking-wider mb-6 z-10"
      >
        <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
        <span>Available for work</span>
      </motion.div>

      {/* Intro Greetings */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-slate-500 dark:text-[#9CA3AF] text-sm sm:text-base font-medium tracking-wide z-10"
      >
        Hi, I'm
      </motion.p>

      {/* Main Heading */}
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="font-display font-extrabold text-5xl sm:text-7xl tracking-tight leading-tight mt-2 z-10 text-slate-800 dark:text-white"
      >
        Marwa <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#C4B5FD] dark:from-[#A78BFA] dark:to-[#C4B5FD]">Ashraf</span>
      </motion.h1>

      {/* Subtitle/Role */}
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-lg sm:text-xl font-semibold font-display text-[#8B5CF6] dark:text-[#A78BFA] mt-3 z-10"
      >
        — Full-Stack Developer
      </motion.h2>

      {/* Short Bio */}
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-base sm:text-lg text-slate-650 dark:text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed mt-4 z-10"
      >
        Full-Stack Developer with a focus on Node.js, Express.js, React.js, Angular and AI-integrated backend systems.
        Experienced building RESTful APIs, multi-role SaaS platforms, and LLM-powered agentic pipelines. Leads architecture decisions and delivers end-to-end features across agile teams.
      </motion.p>

      {/* Buttons Block */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-4 mt-8 z-10"
      >
        <a
          href="#projects"
          className="px-6 py-3 bg-[#8B5CF6] hover:bg-[#7C3AED] dark:bg-[#A78BFA] dark:hover:bg-[#C4B5FD] text-white dark:text-[#0D0D0F] font-semibold rounded-full transition-all shadow-lg shadow-purple-500/10 dark:shadow-[#A78BFA]/10 hover:shadow-purple-500/20 dark:hover:shadow-[#A78BFA]/20 flex items-center space-x-2 cursor-pointer transform hover:-translate-y-0.5"
        >
          <span>View Projects</span>
          <ArrowRight size={16} />
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-slate-350 dark:border-slate-800 text-slate-700 dark:text-[#EDE9FE] hover:bg-slate-100 dark:hover:bg-[#1A1825] font-semibold rounded-full transition-all flex items-center space-x-2 cursor-pointer transform hover:-translate-y-0.5"
        >
          <Mail size={16} />
          <span>Contact Me</span>
        </a>
      </motion.div>

      {/* Social Links */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="flex items-center justify-center gap-3 mt-6 z-10"
      >
        <a 
          href="https://github.com/MarwaAshraf1812" 
          target="_blank" 
          rel="noreferrer" 
          aria-label="GitHub"
          className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#13121A] flex items-center justify-center text-slate-650 dark:text-[#9CA3AF] hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] hover:border-[#8B5CF6]/55 dark:hover:border-[#A78BFA]/50 transition-all transform hover:scale-105"
        >
          <Github size={18} />
        </a>
        <a 
          href="https://www.linkedin.com/in/marwa-ashraf1/" 
          target="_blank" 
          rel="noreferrer" 
          aria-label="LinkedIn"
          className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#13121A] flex items-center justify-center text-slate-650 dark:text-[#9CA3AF] hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] hover:border-[#8B5CF6]/55 dark:hover:border-[#A78BFA]/50 transition-all transform hover:scale-105"
        >
          <Linkedin size={18} />
        </a>
        <a 
          href="mailto:marwaashrafabdullah@gmail.com" 
          aria-label="Email"
          className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#13121A] flex items-center justify-center text-slate-650 dark:text-[#9CA3AF] hover:text-[#8B5CF6] dark:hover:text-[#A78BFA] hover:border-[#8B5CF6]/55 dark:hover:border-[#A78BFA]/50 transition-all transform hover:scale-105"
        >
          <Mail size={18} />
        </a>
      </motion.div>

      {/* Interactive Visual Graphic */}
      <div className="relative w-80 h-80 sm:w-96 sm:h-96 mt-16 flex items-center justify-center z-10">
        {/* Glow behind the rings */}
        <div className="absolute w-56 h-56 bg-purple-500/10 dark:bg-[#A78BFA]/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Outer concentric dashed ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
          className="absolute w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-full border border-slate-200 dark:border-slate-800/70 border-dashed"
        ></motion.div>

        {/* Middle concentric solid ring */}
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="absolute w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] rounded-full border border-slate-250 dark:border-slate-800/80 flex items-center justify-center"
        ></motion.div>

        {/* Inner solid ring container */}
        <div className="absolute w-[160px] h-[160px] sm:w-[190px] sm:h-[190px] rounded-full bg-slate-50 dark:bg-[#13121A]/90 border border-slate-200 dark:border-slate-850 flex items-center justify-center shadow-inner"></div>

        {/* Center Main Badge Circle */}
        <motion.div 
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="absolute w-[110px] h-[110px] sm:w-[130px] sm:h-[130px] rounded-full bg-white dark:bg-[#13121A] border border-slate-200 dark:border-slate-800 flex items-center justify-center p-5 shadow-[0_0_35px_rgba(167,139,250,0.35)] z-10 cursor-pointer"
        >
          <img 
            src={logoImg} 
            alt="Marwa Ashraf Logo" 
            className="w-full h-full object-contain select-none"
          />
        </motion.div>

        {/* Floating Stats Badges */}
        {/* Projects Badge (Top Right) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          className="absolute top-12 right-2 sm:right-6 bg-white dark:bg-[#1A1825]/95 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl text-left shadow-lg backdrop-blur-md z-20 cursor-default"
        >
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider block">Projects</span>
          <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">8+ Deployed</span>
        </motion.div>

        {/* Stack Badge (Bottom Left) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          className="absolute bottom-12 left-2 sm:left-6 bg-white dark:bg-[#1A1825]/95 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl text-left shadow-lg backdrop-blur-md z-20 cursor-default"
        >
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider block">Stack</span>
          <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-[#EDE9FE]">React.js + TS</span>
        </motion.div>
      </div>

      {/* Bouncing Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="mt-6 flex flex-col items-center gap-1.5 z-10"
      >
        <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-[0.25em]">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-slate-400 dark:text-slate-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}
