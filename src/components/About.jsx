import React from 'react'
import { motion } from 'framer-motion'
import { Code2, Cpu, Users } from 'lucide-react'

const FigmaIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className} style={{ width: props.size || 20, height: props.size || 20 }}>
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M12 9h3.5a3.5 3.5 0 1 1-3.5 3.5V9z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v3.5A3.5 3.5 0 0 1 8.5 16H8.5A3.5 3.5 0 0 1 5 12.5z" />
    <path d="M8.5 16H12v2.5a3.5 3.5 0 1 1-7 0v-.5a3.5 3.5 0 0 1 3.5-3.5z" />
  </svg>
)

export default function About() {
  const codeSnippet = `{
  "name": "Marwa Ashraf",
  "role": "Full-Stack Developer",
  "location": "Cairo, Egypt",
  "skills": ["React.js", "Node.js", "Angular", "Express"],
  "focus": ["Clean Architecture", "SOLID Principles"],
  "hobbies": ["UI/UX Design", "Problem Solving"]
}`

  const pillars = [
    {
      icon: <FigmaIcon className="text-[#A78BFA]" size={20} />,
      title: "Figma to Code",
      desc: "Translating wireframes and interactive designs into pixel-perfect, modular code."
    },
    {
      icon: <Code2 className="text-[#A78BFA]" size={20} />,
      title: "Clean Architecture",
      desc: "Enforcing SOLID principles, clean code, and reusable structures for scalability."
    },
    {
      icon: <Cpu className="text-[#A78BFA]" size={20} />,
      title: "API Engineering",
      desc: "Architecting high-performance backend pipelines and RESTful/real-time services."
    },
    {
      icon: <Users className="text-[#A78BFA]" size={20} />,
      title: "Agile Collaborator",
      desc: "Delivering production-ready releases seamlessly within cross-functional teams."
    }
  ]

  return (
    <section id="about" className="py-20 border-t border-slate-100 dark:border-slate-900">
      <div className="mb-16">
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-center mb-4 text-slate-900 dark:text-white">
          A Bit <span className="text-[#A78BFA]">About Me.</span>
        </h2>
        <p className="text-slate-500 dark:text-[#9CA3AF] text-center max-w-md mx-auto">
          My background, core software engineering pillars, and developer DNA.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Interactive IDE Mockup */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-[#13121A] shadow-xl overflow-hidden font-mono text-xs sm:text-sm text-slate-700 dark:text-[#EDE9FE]">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-200/50 dark:bg-[#1A1825] border-b border-slate-200 dark:border-slate-850">
              <div className="flex space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-[#EF4444] opacity-80"></span>
                <span className="w-3 h-3 rounded-full bg-[#F59E0B] opacity-80"></span>
                <span className="w-3 h-3 rounded-full bg-[#10B981] opacity-80"></span>
              </div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-sans font-medium">developer.json</span>
              <div className="w-10"></div>
            </div>

            {/* Terminal Code Snippet */}
            <div className="p-5 overflow-x-auto leading-relaxed">
              <pre className="text-slate-600 dark:text-[#9CA3AF]">
                <code className="language-json">
                  {codeSnippet.split('\n').map((line, idx) => (
                    <div key={idx} className="flex">
                      <span className="w-5 select-none text-slate-350 dark:text-slate-600 text-right pr-2">{idx + 1}</span>
                      <span className="flex-1">
                        {line.includes('"') ? (
                          line.split(/(".*?"|[:[\]{}])/).map((part, pIdx) => {
                            if (part.startsWith('"')) {
                              // Style JSON strings
                              const isKey = line.indexOf(part) < line.indexOf(':')
                              return (
                                <span 
                                  key={pIdx} 
                                  className={isKey ? "text-[#8B5CF6] dark:text-[#A78BFA]" : "text-[#10B981] dark:text-[#34D399]"}
                                >
                                  {part}
                                </span>
                              )
                            }
                            return <span key={pIdx}>{part}</span>
                          })
                        ) : (
                          line
                        )}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Narrative Story & Core Pillars Grid */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="space-y-4">
            <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
              Bridging design fidelity and functional code.
            </h3>
            <p className="text-slate-650 dark:text-[#9CA3AF] leading-relaxed text-sm sm:text-base">
              I am a Full-Stack Software Engineer dedicated to crafting web solutions that perform efficiently under the hood and delight users visually. With extensive training from the Information Technology Institute (ITI) and ALX Backend specialization, I leverage modern tech stacks to deploy responsive, maintainable products.
            </p>
          </div>

          {/* Grid of Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -4 }}
                className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/80 bg-[#F9FAFB] dark:bg-[#1A1825]/40 hover:border-[#A78BFA]/30 transition-all duration-300 flex space-x-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#13121A] flex items-center justify-center flex-shrink-0 shadow-inner">
                  {pillar.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
