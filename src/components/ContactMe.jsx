import React, { useState } from 'react'
import { Mail, Send, CheckCircle, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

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

export default function ContactMe() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError(null)
    setSubmitted(false)

    try {
      const response = await fetch("https://formsubmit.co/ajax/ashrafmarwa987@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`
        })
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.message || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      console.error('Contact submit error:', err)
      setError(err.message || 'Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  return (
    <section id="contact" className="py-20 border-t border-slate-100 dark:border-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Call to Action */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-[10px] font-extrabold text-[#A78BFA] uppercase tracking-[0.2em] block mb-2">
              Get in Touch
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white">
              Let's <span className="text-[#A78BFA]">Connect.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-[#9CA3AF] leading-relaxed">
            Have an interesting opportunity, a freelance project, or just want to discuss architecture design, API development, or clean code integrations? Drop a message and let's start the conversation.
          </p>

          {/* Availability Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Open to freelance & contract roles</span>
          </div>

          {/* Contact Details Card */}
          <div className="space-y-4 pt-6 border-t border-slate-150 dark:border-slate-850/60">
            <a 
              href="mailto:marwaashrafabdullah@gmail.com" 
              className="flex items-center space-x-3.5 text-sm font-semibold text-slate-700 dark:text-[#9CA3AF] hover:text-[#A78BFA] transition-colors group"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#1A1825]/90 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:bg-[#A78BFA]/10 group-hover:text-[#A78BFA] transition-all">
                <Mail size={16} />
              </div>
              <span>marwaashrafabdullah@gmail.com</span>
            </a>

            <div className="flex space-x-3 pt-2">
              <a 
                href="https://github.com/MarwaAshraf1812" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#13121A]/80 flex items-center justify-center text-slate-500 dark:text-[#9CA3AF] hover:text-[#A78BFA] hover:border-[#A78BFA]/30 hover:bg-[#A78BFA]/5 hover:-translate-y-1 transition-all"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://www.linkedin.com/in/marwa-ashraf1/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#13121A]/80 flex items-center justify-center text-slate-500 dark:text-[#9CA3AF] hover:text-[#A78BFA] hover:border-[#A78BFA]/30 hover:bg-[#A78BFA]/5 hover:-translate-y-1 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Premium Form Card */}
        <div className="lg:col-span-7">
          <form 
            onSubmit={handleContactSubmit} 
            className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-850/80 bg-[#F9FAFB] dark:bg-[#13121A]/70 shadow-sm space-y-6 relative overflow-hidden"
          >
            {/* Form decorative background glow */}
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-indigo-500/5 dark:bg-[#8B5CF6]/5 rounded-full blur-2xl pointer-events-none"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800/80 bg-white dark:bg-[#1A1825]/90 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#A78BFA] focus:ring-[3px] focus:ring-[#A78BFA]/10 hover:border-slate-350 dark:hover:border-slate-700 transition-all text-sm"
                  placeholder="Marwa Ashraf"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800/80 bg-white dark:bg-[#1A1825]/90 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#A78BFA] focus:ring-[3px] focus:ring-[#A78BFA]/10 hover:border-slate-350 dark:hover:border-slate-700 transition-all text-sm"
                  placeholder="marwa@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-250 dark:border-slate-800/80 bg-white dark:bg-[#1A1825]/90 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#A78BFA] focus:ring-[3px] focus:ring-[#A78BFA]/10 hover:border-slate-350 dark:hover:border-slate-700 transition-all resize-none text-sm"
                placeholder="Hi Marwa, I'd love to chat about..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={{ scale: sending ? 1 : 1.01 }}
              whileTap={{ scale: sending ? 1 : 0.99 }}
              className={`w-full py-3.5 font-bold rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 group ${
                sending 
                  ? 'bg-slate-300 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed shadow-none' 
                  : 'bg-[#A78BFA] hover:bg-[#8B5CF6] text-[#0D0D0F] hover:text-white cursor-pointer hover:shadow-[#A78BFA]/20'
              }`}
            >
              <span>{sending ? 'Sending...' : 'Send Message'}</span>
              {!sending && (
                <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </motion.button>

            {/* Success/Error Feedback Popups */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-semibold"
                >
                  <CheckCircle size={16} />
                  <span>Thank you! Your message has been sent successfully.</span>
                </motion.div>
              )}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-semibold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  )
}