'use client'

import { useState } from 'react'
import { Check, Loader2, Sparkles, Trophy, Heart, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'

const features = [
  { icon: Trophy, text: 'Score tracking & Leaderboards' },
  { icon: Sparkles, text: 'Monthly prize draws' },
  { icon: Heart, text: 'Direct charity contribution' },
  { icon: ShieldCheck, text: 'Official winner verification' },
]

export default function SubscribePage() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleSubscribe = async (plan: 'monthly' | 'yearly') => {
    setLoading(plan)
    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        toast.error(data.error || 'Something went wrong')
      }
    } catch {
      toast.error('Failed to initiate checkout')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent"
          >
            Join the Golf Charity Club
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Track your progress, win prizes, and support amazing causes. Choose the plan that fits your game.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly Plan */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-[#161616] border border-white/10 p-8 rounded-2xl flex flex-col h-full">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-300 mb-2">Monthly</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">£9.99</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-white/5 p-1.5 rounded-full">
                      <feature.icon className="w-4 h-4 text-emerald-500" />
                    </div>
                    <span className="text-gray-300">{feature.text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleSubscribe('monthly')}
                disabled={!!loading}
                className="w-full py-4 rounded-xl font-semibold bg-white text-black hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading === 'monthly' && <Loader2 className="w-5 h-5 animate-spin" />}
                Subscribe Now
              </button>
            </div>
          </motion.div>

          {/* Yearly Plan */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
            <div className="relative bg-[#161616] border border-emerald-500/20 p-8 rounded-2xl flex flex-col h-full overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="bg-emerald-500/10 text-emerald-500 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20">
                  SAVE 17%
                </span>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-emerald-400 mb-2">Yearly</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">£99</span>
                  <span className="text-gray-500">/year</span>
                </div>
                <p className="text-gray-500 text-sm mt-1">Billed annually</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-emerald-500/10 p-1.5 rounded-full">
                      <feature.icon className="w-4 h-4 text-emerald-500" />
                    </div>
                    <span className="text-gray-300">{feature.text}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500/10 p-1.5 rounded-full">
                    <Check className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-gray-300 font-medium">Priority support</span>
                </div>
              </div>

              <button
                onClick={() => handleSubscribe('yearly')}
                disabled={!!loading}
                className="w-full py-4 rounded-xl font-semibold bg-emerald-500 text-black hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading === 'yearly' && <Loader2 className="w-5 h-5 animate-spin" />}
                Subscribe Yearly
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 text-center text-gray-500 text-sm">
          <p>Secure payments by Stripe. Cancel anytime.</p>
        </div>
      </div>
    </div>
  )
}
