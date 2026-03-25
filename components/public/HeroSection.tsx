'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const start = 23900
    const end = 24380
    const duration = 2000
    let startTime: number | null = null

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * (end - start) + start))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Floating Numbers Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              y: '110vh', 
              x: `${Math.random() * 100}vw`,
              opacity: 0,
              scale: 0.5
            }}
            animate={{ 
              y: '-20vh',
              opacity: [0, 1, 1, 0],
              rotate: 360
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "linear"
            }}
            className="absolute text-5xl md:text-8xl font-black text-purple-600/20 select-none italic"
          >
            {Math.floor(Math.random() * 45) + 1}
          </motion.div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
               £<span className="text-white tabular-nums">{count.toLocaleString()}</span> donated to charity
            </span>
          </div>

          <h1 className="text-6xl md:text-9xl font-black tracking-tight leading-[0.9]">
            Play Golf.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">Change Lives.</span><br />
            Win Prizes.
          </h1>

          <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Every score you enter funds a charity you love.<br className="hidden md:block" />
            Every month, someone wins big.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
            <Link 
              href="/signup" 
              className="group relative px-12 py-5 bg-purple-600 text-white font-black uppercase tracking-widest text-sm rounded-full transition-all hover:bg-purple-700 hover:scale-105 shadow-2xl shadow-purple-600/40"
            >
              Start Playing
              <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
            </Link>
            <Link 
              href="#how-it-works" 
              className="px-12 py-5 border border-white/10 hover:bg-white/5 text-white font-black uppercase tracking-widest text-sm rounded-full transition-all"
            >
              How it works
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Visual Accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 group cursor-pointer">
          <p className="text-[10px] uppercase font-black tracking-[0.3em] text-zinc-600 group-hover:text-zinc-400 transition-colors">Scroll to explore</p>
          <div className="w-px h-12 bg-gradient-to-b from-purple-600 to-transparent" />
      </div>
    </section>
  )
}
