'use client'

import { useState } from 'react'
import { 
  User, 
  Heart, 
  ShieldAlert, 
  Loader2, 
  Check, 
  ExternalLink,
  ChevronDown
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

interface Charity {
  id: string
  name: string
  description: string | null
}

export default function SettingsForm({ 
  initialData, 
  charities 
}: { 
  initialData: any
  charities: Charity[] 
}) {
  const [fullName, setFullName] = useState(initialData?.full_name || '')
  const [charityId, setCharityId] = useState(initialData?.charity_id || '')
  const [contribution, setContribution] = useState(initialData?.charity_contribution_pct || 10)
  const [isSaving, setIsSaving] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const router = useRouter()

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          charity_id: charityId,
          charity_contribution_pct: contribution
        })
      })

      if (!res.ok) throw new Error('Update failed')
      
      toast.success('Settings saved!')
      router.refresh()
    } catch (err) {
      toast.error('Could not save settings.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancelSubscription = async () => {
    if (!confirm('Are you sure? Your subscription will remain active until the end of the current billing period.')) return
    
    setIsCancelling(true)
    try {
      const res = await fetch('/api/stripe/cancel', { method: 'POST' })
      if (!res.ok) throw new Error('Cancellation failed')
      
      toast.success('Subscription cancelled')
      router.refresh()
    } catch (err) {
      toast.error('Cancellation failed. Please contact support.')
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <div className="space-y-12">
      {/* Profile Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-emerald-500">
          <User className="w-5 h-5" />
          <h2 className="text-lg font-bold">Personal Information</h2>
        </div>
        
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Full Name</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="Your full name"
            />
          </div>

          <button 
            type="submit"
            disabled={isSaving}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-black px-6 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 min-w-[120px]"
          >
            {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Check className="w-5 h-5" />}
            Save Changes
          </button>
        </form>
      </section>

      {/* Charity Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-rose-400">
          <Heart className="w-5 h-5" />
          <h2 className="text-lg font-bold">Charity Preferences</h2>
        </div>

        <div className="space-y-6 bg-white/5 border border-white/10 p-6 rounded-2xl">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Selected Charity</label>
            <div className="relative">
              <select 
                value={charityId}
                onChange={(e) => setCharityId(e.target.value)}
                className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-emerald-500/50 transition-colors pr-10"
              >
                <option value="">Select a charity to support</option>
                {charities.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            </div>
            {charityId && (
              <p className="text-xs text-zinc-500 mt-2">
                {charities.find(c => c.id === charityId)?.description}
              </p>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-zinc-400">Contribution Percentage</label>
              <span className="text-lg font-black text-emerald-500">{contribution}%</span>
            </div>
            <input 
              type="range"
              min="10"
              max="100"
              step="5"
              value={contribution}
              onChange={(e) => setContribution(parseInt(e.target.value))}
              className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
              <span>Min 10%</span>
              <span>Full 100%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-amber-500">
          <ShieldAlert className="w-5 h-5" />
          <h2 className="text-lg font-bold">Subscription & Billing</h2>
        </div>

        <div className="p-6 bg-[#0a0a0a] border border-red-500/10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-bold">Manage overall billing</p>
            <p className="text-sm text-zinc-500">Update payment methods or view invoices via Stripe.</p>
          </div>
          <button className="flex items-center gap-2 text-sm font-bold bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition-all">
            Billing Portal <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        {initialData?.subscription_status === 'active' && (
          <div className="pt-6 border-t border-white/5">
            <button 
              onClick={handleCancelSubscription}
              disabled={isCancelling}
              className="text-red-500 hover:text-red-400 text-sm font-medium underline flex items-center gap-2"
            >
              {isCancelling && <Loader2 className="w-4 h-4 animate-spin" />}
              Cancel active subscription
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
