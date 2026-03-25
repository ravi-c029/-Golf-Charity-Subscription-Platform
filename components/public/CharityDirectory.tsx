'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Heart, 
  ChevronRight, 
  X
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import Image from 'next/image'

interface Charity {
  id: string
  name: string
  description: string | null
  image_url: string | null
}

export default function CharityDirectory({ initialCharities }: { initialCharities: Charity[] }) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Health', 'Education', 'Environment', 'Animals', 'Research']

  const filteredCharities = initialCharities.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    (c.description?.toLowerCase() || '').includes(search.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
        <header className="space-y-6 flex-1">
          <h2 className="text-sm font-black uppercase tracking-[0.3em] text-purple-500">The Network</h2>
          <p className="text-4xl md:text-6xl font-black">Choose your cause</p>
          <p className="text-xl text-zinc-500 font-medium max-w-xl">
             We work with some of the most impactful organizations globally. Your game, your choice.
          </p>
        </header>

        <div className="w-full md:w-auto flex flex-col gap-4">
           {/* Search Input */}
           <div className="relative group w-full md:w-96">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-purple-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search charities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-sm focus:outline-none focus:border-purple-500/50 focus:ring-4 ring-purple-500/5 transition-all"
              />
              {search && (
                 <button onClick={() => setSearch('')} className="absolute right-6 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full">
                    <X className="w-3 h-3" />
                 </button>
              )}
           </div>

           {/* Filter Pills */}
           <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((cat) => (
                 <button
                   key={cat}
                   onClick={() => setActiveCategory(cat)}
                   className={cn(
                      "flex-shrink-0 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                      activeCategory === cat ? "bg-white text-black" : "bg-white/5 text-zinc-500 hover:bg-white/10"
                   )}
                 >
                    {cat}
                 </button>
              ))}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredCharities.map((charity, i) => (
            <motion.div
              layout
              key={charity.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group relative bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 transition-all p-8 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-8">
                 <div className="w-20 h-20 bg-white shadow-2xl rounded-2xl overflow-hidden flex items-center justify-center border border-white/5 transform group-hover:-rotate-3 transition-transform relative">
                   {charity.image_url ? (
                     <Image src={charity.image_url} alt={charity.name} fill className="object-cover" />
                   ) : (
                     <Heart className="w-8 h-8 text-rose-500" />
                   )}
                 </div>
                 <div className="p-2 border border-white/5 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4" />
                 </div>
              </div>

              <div className="space-y-4 flex-1">
                 <h3 className="text-xl font-bold group-hover:text-purple-400 transition-colors">{charity.name}</h3>
                 <p className="text-sm text-zinc-500 leading-relaxed line-clamp-3">
                   {charity.description}
                 </p>
              </div>

              <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Impact Verified</span>
                 </div>
                 <Link href={`/charities/${charity.id}`} className="text-[10px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-white transition-colors">
                    Learn More
                 </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-20 text-center">
         <Link href="/signup" className="group text-sm font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-all inline-flex items-center gap-4">
            View all 12 partner charities
            <div className="w-12 h-px bg-zinc-800 group-hover:w-20 transition-all group-hover:bg-purple-600" />
         </Link>
      </div>
    </div>
  )
}
