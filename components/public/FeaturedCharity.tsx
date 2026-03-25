'use client'

import { motion } from 'framer-motion'
import { Heart, Users, TrendingUp, Globe } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface Charity {
  id: string
  name: string
  description: string | null
  image_url: string | null
  website: string | null
}

export default function FeaturedCharity({ charity }: { charity: Charity | null }) {
  if (!charity) return null

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative group h-[500px] w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-[48px] rotate-2 scale-[1.02] opacity-20 blur-xl group-hover:rotate-1 transition-transform" />
          <div className="relative h-full w-full rounded-[48px] overflow-hidden border border-white/10">
            {charity.image_url ? (
              <Image 
                src={charity.image_url} 
                alt={charity.name} 
                fill
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            ) : (
              <div className="w-full h-full bg-[#111] flex items-center justify-center">
                <Heart className="w-24 h-24 text-zinc-800" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
            <div className="absolute bottom-12 left-12 right-12">
               <div className="p-1 px-3 bg-white/10 backdrop-blur-md rounded-full inline-flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Featured Impact Partner</span>
               </div>
               <h3 className="text-4xl font-black text-white">{charity.name}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <header className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-black leading-tight tracking-tight">Your golf game can fund this mission.</h2>
            <p className="text-xl text-zinc-500 leading-relaxed font-medium">
              {charity.description}
            </p>
          </header>

          <div className="grid grid-cols-2 gap-8">
             <div className="space-y-4">
                <div className="p-3 bg-white/5 rounded-2xl w-fit"><Users className="w-6 h-6 text-purple-400" /></div>
                <div>
                   <p className="text-3xl font-black tabular-nums">1,240+</p>
                   <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Active Supporters</p>
                </div>
             </div>
             <div className="space-y-4">
                <div className="p-3 bg-white/5 rounded-2xl w-fit"><TrendingUp className="w-6 h-6 text-emerald-400" /></div>
                <div>
                   <p className="text-3xl font-black tabular-nums">£4,850</p>
                   <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Donated this year</p>
                </div>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <Link 
              href="/signup" 
              className="px-8 py-4 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-zinc-200 transition-all text-center"
            >
              Support {charity.name}
            </Link>
            {charity.website && (
              <a 
                href={charity.website}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 border border-white/10 hover:bg-white/5 text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl transition-all inline-flex items-center justify-center gap-2"
              >
                Visit Website <Globe className="w-4 h-4" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
