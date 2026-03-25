'use client'

import { motion } from 'framer-motion'
import { 
  Trophy, 
  Coins, 
  RefreshCcw,
  Sparkles,
  ArrowUpRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface PrizePoolProps {
  pool: number
  jackpot: number
}

const tiers = [
  {
    name: 'Jackpot',
    match: '5 Matches',
    share: '40%',
    color: 'from-amber-400 to-amber-600',
    icon: Trophy,
    feature: 'Rolls over if unclaimed'
  },
  {
    name: 'Silver Tier',
    match: '4 Matches',
    share: '35%',
    color: 'from-zinc-300 to-zinc-500',
    icon: Sparkles,
    feature: 'Split between winners'
  },
  {
    name: 'Bronze Tier',
    match: '3 Matches',
    share: '25%',
    color: 'from-orange-500 to-rose-600',
    icon: Coins,
    feature: 'Fixed prize minimum'
  }
]

export default function PrizePoolExplainer({ pool, jackpot }: PrizePoolProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 text-center">
      <header className="mb-24 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <RefreshCcw className="w-3 h-3 text-emerald-500 animate-spin-slow" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Live Estimates for This Month</span>
        </div>
        <h2 className="text-5xl md:text-8xl font-black leading-tight">Matched Numbers.<br />Guaranteed Prizes.</h2>
        <div className="flex items-end justify-center gap-4 mt-8">
           <div className="text-left">
              <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mb-1">Projected Pool</p>
              <p className="text-4xl font-black tabular-nums">£{pool.toLocaleString()}</p>
           </div>
           <div className="h-10 w-px bg-white/10 mx-4" />
           <div className="text-left">
              <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mb-1">Accumulated Jackpot</p>
              <p className="text-4xl font-black text-amber-500 tabular-nums">£{jackpot.toLocaleString()}</p>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            className="group relative p-10 bg-[#0a0a0a] border border-white/5 rounded-[40px] hover:border-white/10 transition-all cursor-default overflow-hidden"
          >
            {/* Background Glow */}
            <div className={cn(
              "absolute top-[-10%] right-[-10%] w-40 h-40 blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity bg-gradient-to-br",
              tier.color
            )} />
            
            <div className="relative z-10 space-y-8 text-left">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br shadow-xl transition-transform group-hover:scale-110 group-hover:rotate-3",
                tier.color
              )}>
                <tier.icon className="w-6 h-6 text-black" />
              </div>

              <div>
                <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-2">{tier.match}</p>
                <h3 className="text-3xl font-black mb-4">{tier.name}</h3>
                <div className="flex items-baseline gap-2">
                   <span className="text-5xl font-black">{tier.share}</span>
                   <span className="text-xs font-bold text-zinc-600 uppercase tracking-widest">of pool</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                 <p className="text-xs font-medium text-zinc-500 flex items-center gap-2 italic">
                    <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                    {tier.feature}
                 </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-16 text-zinc-600 text-[10px] font-bold uppercase tracking-widest max-w-lg mx-auto leading-loose">
         The prize pool is shared among all winners in each tier. In the event of no 5-match winners, the jackpot tier carries forward to the following month. 25% of all subscriptions go directly to charity.
      </p>
    </div>
  )
}
