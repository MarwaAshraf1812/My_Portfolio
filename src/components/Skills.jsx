import React, { useState, useRef, useEffect } from 'react'
import {
  Layers,
  Code,
  Brain,
  Terminal,
  Database,
  Server,
  GitBranch,
  Globe,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillsCategories } from '../data/portfolioData'

const renderCategoryIcon = (iconName, gradient, size = 20) => {
  const props = { stroke: gradient, size, className: "flex-shrink-0" };
  switch (iconName) {
    case 'Layers': return <Layers {...props} />
    case 'Code': return <Code {...props} />
    case 'Brain': return <Brain {...props} />
    case 'Terminal': return <Terminal {...props} />
    case 'Database': return <Database {...props} />
    case 'Server': return <Server {...props} />
    case 'GitBranch': return <GitBranch {...props} />
    case 'Globe': return <Globe {...props} />
    default: return <Code {...props} />
  }
}

const getCategoryDescription = (title) => {
  switch (title) {
    case 'Frontend Technologies':
      return 'Designing responsive, accessible, and fast interface architectures with modern library frameworks.'
    case 'Backend Technologies':
      return 'Building robust middleware pipelines, routing structures, and integrated web communication protocols.'
    case 'AI':
      return 'Exploring semantic search capabilities, orchestrating pipelines, and fine-tuning model responses.'
    case 'Programming Languages':
      return 'Leveraging strongly typed or dynamic scripting syntax to solve complex logical problems.'
    case 'Database Management':
      return 'Creating normalized database structures, aggregation templates, and database transaction queries.'
    case 'DevOps Tools':
      return 'Containerizing applications, server deployment setups, and managing continuous integrations.'
    case 'Software Engineering':
      return 'Structuring systems using clean design principles, architectural patterns, and testing protocols.'
    default:
      return 'Professional toolkit designed to build robust and scalable software products.'
  }
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0)
  const tabsRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const checkScrollLimits = () => {
    if (tabsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current
      setShowLeftArrow(scrollLeft > 10)
      setShowRightArrow(scrollWidth - scrollLeft - clientWidth > 10)
    }
  }

  useEffect(() => {
    const el = tabsRef.current
    if (el) {
      el.addEventListener('scroll', checkScrollLimits)
      checkScrollLimits()
      window.addEventListener('resize', checkScrollLimits)
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScrollLimits)
      window.removeEventListener('resize', checkScrollLimits)
    }
  }, [])

  const scrollTabs = (direction) => {
    if (tabsRef.current) {
      const scrollAmount = direction === 'left' ? -180 : 180
      tabsRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-slate-100 dark:border-slate-900">
      <style>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Header */}
      <div className="mb-12 sm:mb-16 px-4">
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-center mb-4 text-slate-900 dark:text-white">
          Technical <span className="text-[#A78BFA]">Toolkit.</span>
        </h2>
        <p className="text-slate-500 dark:text-[#9CA3AF] text-center max-w-md mx-auto text-sm sm:text-base">
          A comprehensive and structured breakdown of my front-end capabilities, backend systems, and developer pillars.
        </p>
      </div>

      {/* Interactive Tabs Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start px-4">
        {/* Left Side: Category Tabs Column (With scroll navigation chevrons on mobile) */}
        <div className="md:col-span-4 relative w-full flex items-center">
          {/* Mobile Left Chevron Button */}
          {showLeftArrow && (
            <button
              onClick={() => scrollTabs('left')}
              className="absolute left-0 z-20 w-8 h-8 rounded-full bg-white/90 dark:bg-[#13121A]/90 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-md hover:scale-105 transition-all md:hidden cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft size={16} className="text-[#8B5CF6] dark:text-[#A78BFA]" />
            </button>
          )}

          {/* Mobile Right Chevron Button */}
          {showRightArrow && (
            <button
              onClick={() => scrollTabs('right')}
              className="absolute right-0 z-20 w-8 h-8 rounded-full bg-white/90 dark:bg-[#13121A]/90 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-md hover:scale-105 transition-all md:hidden cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight size={16} className="text-[#8B5CF6] dark:text-[#A78BFA]" />
            </button>
          )}

          {/* Scroll fade masks for mobile viewports */}
          <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white dark:from-[#0D0D0F] to-transparent pointer-events-none md:hidden z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white dark:from-[#0D0D0F] to-transparent pointer-events-none md:hidden z-10" />

          {/* Horizontally scrollable list */}
          <div
            ref={tabsRef}
            className="flex md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-3 md:pb-0 scrollbar-none border-b md:border-b-0 border-slate-200/50 dark:border-slate-800/60 px-4 md:px-2 w-full"
          >
            {skillsCategories.map((category, idx) => {
              const isActive = activeTab === idx
              return (
                <button
                  key={category.title}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex-shrink-0 cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#A78BFA]/10 border border-[#A78BFA]/30 text-[#8B5CF6] dark:text-[#A78BFA]'
                      : 'bg-[#F9FAFB] dark:bg-[#1A1825]/30 border border-slate-200/60 dark:border-slate-900 text-slate-600 dark:text-[#9CA3AF] hover:bg-slate-55 dark:hover:bg-[#1A1825]/60 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 sm:space-x-3">
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                      isActive ? 'bg-[#A78BFA]/20' : 'bg-slate-100 dark:bg-[#13121A]'
                    }`}>
                      {renderCategoryIcon(category.icon, isActive ? '#8B5CF6' : '#9CA3AF', 14)}
                    </div>
                    <span>{category.title}</span>
                  </div>
                  <ChevronRight 
                    size={16} 
                    className={`hidden md:block transition-transform duration-300 ${
                      isActive ? 'translate-x-1 text-[#8B5CF6] dark:text-[#A78BFA]' : 'text-slate-400 opacity-0 group-hover:opacity-100'
                    }`} 
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Side: Dynamic Skills Viewer */}
        <div className="md:col-span-8 bg-[#F9FAFB] dark:bg-[#13121A]/80 border border-slate-200 dark:border-slate-850 rounded-2xl p-5 sm:p-8 relative min-h-[250px] shadow-sm flex flex-col justify-between overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 dark:bg-[#8B5CF6]/5 rounded-full blur-3xl pointer-events-none"></div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col justify-between"
            >
              <div>
                {/* Active Category Header */}
                <div className="flex items-center space-x-3 sm:space-x-4 mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#A78BFA]/15 border border-[#A78BFA]/20 flex items-center justify-center flex-shrink-0 shadow-inner">
                    {renderCategoryIcon(skillsCategories[activeTab].icon, '#A78BFA', 20)}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-lg sm:text-2xl text-slate-900 dark:text-white">
                      {skillsCategories[activeTab].title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-[#8B5CF6] dark:text-[#A78BFA] font-medium tracking-wide">
                      {skillsCategories[activeTab].skills.length} core competencies
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-[#9CA3AF] leading-relaxed max-w-xl mb-6">
                  {getCategoryDescription(skillsCategories[activeTab].title)}
                </p>

                {/* Skills Flex-Wrap Badge Layout */}
                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                  {skillsCategories[activeTab].skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.03 }}
                      className="text-xs bg-[#E5E7EB]/30 dark:bg-[#1A1825]/90 text-slate-700 dark:text-[#A78BFA] border border-slate-300/40 dark:border-[#A78BFA]/15 hover:border-[#A78BFA]/45 hover:bg-[#A78BFA]/5 transition-all duration-300 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold cursor-default shadow-sm flex items-center space-x-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]"></span>
                      <span>{skill}</span>
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Note */}
              <div className="mt-8 pt-4 border-t border-slate-200/50 dark:border-slate-800/40 flex items-center space-x-2 text-[10px] sm:text-xs text-slate-400 dark:text-slate-500">
                <Sparkles size={12} className="text-[#A78BFA] flex-shrink-0" />
                <span>Core tools and library frameworks used for production deployment.</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
