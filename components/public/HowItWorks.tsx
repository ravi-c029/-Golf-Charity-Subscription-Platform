'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { 
  Users, 
  Target, 
  Trophy, 
  MousePointer2 
} from 'lucide-react'

const steps = [
  {
    title: 'Subscribe',
    desc: 'Join our community for just £9.99/month. Your subscription fuels charitable work and enters you into the monthly draw.',
    icon: Users,
    color: 'bg-indigo-500'
  },
  {
    title: 'Enter 5 Scores',
    desc: 'Submit your last 5 Stableford scores each month. No pressure—we use a rolling 5-score system to keep it fair.',
    icon: Target,
    color: 'bg-purple-500'
  },
  {
    title: 'Win & Give',
    desc: 'Match numbers to win cash prizes. Even if you don’t, your selected charity receives a donation every single month.',
    icon: Trophy,
    color: 'bg-rose-500'
  }
]

export default function HowItWorks() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  })

  const lineWidth = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"])

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-6 relative">
      <div className="text-center mb-24 space-y-4">
        <h2 className="text-sm font-black uppercase tracking-[0.3em] text-purple-500">The Blueprint</h2>
        <p className="text-4xl md:text-6xl font-black">How it works</p>
      </div>

      <div className="relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-[68px] left-[15%] right-[15%] h-0.5 bg-white/5 overflow-hidden">
          <motion.div 
            style={{ width: lineWidth }}
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="text-center space-y-6 group"
            >
              <div className="relative">
                <div className={`w-32 h-32 ${step.color} rounded-[32px] mx-auto flex items-center justify-center relative z-10 shadow-2xl transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  <step.icon className="w-12 h-12 text-white" />
                </div>
                {/* Background Glow */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 ${step.color}/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
              
              <div className="space-y-3 px-4">
                <h3 className="text-2xl font-black">{step.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-24 text-center"
      >
         <button className="inline-flex items-center gap-2 group px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all">
            <span className="text-xs font-black uppercase tracking-widest">Learn more about the rules</span>
            <MousePointer2 className="w-4 h-4 text-purple-500 group-hover:translate-x-1 transition-transform" />
         </button>
      </motion.div>
    </div>
  )
}
