'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Sparkles, ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="py-44 relative bg-black overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/5 blur-[160px] rounded-full" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="p-3 bg-white/5 rounded-3xl w-fit mx-auto border border-white/5 mb-8">
             <Sparkles className="w-8 h-8 text-amber-400" />
          </div>

          <h2 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter">
            Ready to make your<br />
            golf game count?
          </h2>

          <p className="text-xl md:text-2xl text-zinc-500 max-w-xl mx-auto font-medium leading-relaxed">
            The next draw closes in <span className="text-white font-bold">12 days</span>. Join 2,400+ players today.
          </p>

          <div className="pt-8">
            <Link 
              href="/signup" 
              className="group relative inline-flex flex-col items-center gap-4"
            >
               <div className="px-12 py-6 bg-white text-black font-black uppercase tracking-[0.2em] text-sm rounded-[32px] hover:bg-zinc-200 transition-all hover:scale-105 shadow-[0_0_60px_-15px_rgba(255,255,255,0.4)] flex items-center gap-3">
                  Subscribe from £9.99/month
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
               </div>
               <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-4">
                  Cancel anytime. 25% to charity guaranteed.
               </p>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Extreme Floating numbers for finale */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 select-none">
          <div className="absolute top-1/4 left-10 text-[200px] font-black text-white/5 -rotate-12 italic">18</div>
          <div className="absolute bottom-1/4 right-10 text-[200px] font-black text-white/5 rotate-12 italic">45</div>
      </div>
    </section>
  )
}
