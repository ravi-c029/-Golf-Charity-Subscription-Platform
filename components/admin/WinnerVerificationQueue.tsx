'use client'

import { useState } from 'react'
import { 
  Search, 
  CheckCircle2, 
  XCircle, 
  ExternalLink, 
  Clock, 
  FileText,
  CreditCard,
  Loader2,
  AlertCircle
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

interface Winner {
  id: string
  user_id: string
  draw_id: string
  proof_url: string | null
  verification_status: 'pending' | 'approved' | 'rejected'
  payout_status: 'pending' | 'paid'
  admin_notes: string | null
  created_at: string
  users: { full_name: string | null, email: string }
  draws: { month: number, year: number }
  draw_entries: { prize_amount: number, prize_tier: string, user_scores: number[] }
}

export default function WinnerVerificationQueue({ initialWinners }: { initialWinners: Winner[] }) {
  const [winners, setWinners] = useState(initialWinners)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('pending')
  const [processingId, setProcessingId] = useState<string | null>(null)
  const router = useRouter()

  const handleVerify = async (id: string, action: 'approve' | 'reject') => {
    const notes = action === 'reject' ? prompt('Enter reason for rejection:') : null
    if (action === 'reject' && notes === null) return

    setProcessingId(id)
    try {
      const res = await fetch(`/api/winners/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, admin_notes: notes })
      })

      if (!res.ok) throw new Error('Verification failed')
      
      toast.success(`Winner ${action}d`)
      router.refresh()
    } catch (err) {
      toast.error('Could not update status.')
    } finally {
      setProcessingId(null)
    }
  }

  const handlePayout = async (id: string) => {
    setProcessingId(id)
    try {
      const res = await fetch(`/api/winners/${id}/payout`, {
        method: 'PATCH'
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Payout failed')
      }
      
      toast.success('Marked as paid')
      router.refresh()
    } catch (err) {
      const error = err as Error
      toast.error(error.message)
    } finally {
      setProcessingId(null)
    }
  }

  const filteredWinners = winners.filter(w => {
    if (filter === 'all') return true
    return w.verification_status === filter
  })

  return (
    <div className="flex flex-col">
       <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
        <div className="flex items-center gap-2">
           <button 
            onClick={() => setFilter('all')}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              filter === 'all' ? "bg-white text-black" : "text-zinc-500 hover:text-white"
            )}
          >
            All Claims
          </button>
          <button 
            onClick={() => setFilter('pending')}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              filter === 'pending' ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20" : "text-zinc-500 hover:text-white"
            )}
          >
            Pending Review
          </button>
          <button 
            onClick={() => setFilter('approved')}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              filter === 'approved' ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "text-zinc-500 hover:text-white"
            )}
          >
            Approved
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Winner</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Draw</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Prize</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-center">Proof</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Status</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
             {filteredWinners.length === 0 ? (
                <tr>
                   <td colSpan={6} className="px-6 py-12 text-center text-zinc-600">
                      <Clock className="w-10 h-10 mx-auto mb-4 opacity-20" />
                      <p className="text-sm font-medium">No claims in this category</p>
                   </td>
                </tr>
             ) : (
                filteredWinners.map((winner) => (
                  <tr key={winner.id} className="group hover:bg-white/[0.01] transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-white leading-tight">{winner.users.full_name || 'Anonymous'}</p>
                        <p className="text-[10px] text-zinc-500 font-medium">{winner.users.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium">
                        {new Date(winner.draws.year, winner.draws.month - 1).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-0.5">
                        <p className="text-lg font-black text-emerald-500 leading-none">£{winner.draw_entries.prize_amount.toFixed(2)}</p>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">{winner.draw_entries.prize_tier.replace('_', ' ')}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {winner.proof_url ? (
                        <a 
                          href={winner.proof_url} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 p-2 bg-white/5 hover:bg-white/10 rounded-lg text-emerald-400 text-xs font-bold transition-all"
                        >
                          <FileText className="w-4 h-4" />
                          View
                        </a>
                      ) : (
                        <span className="text-[10px] text-zinc-700 font-bold uppercase tracking-widest">Not Uploaded</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <div className={cn(
                           "inline-flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest",
                           winner.verification_status === 'approved' ? "bg-emerald-500/10 text-emerald-500" :
                           winner.verification_status === 'rejected' ? "bg-red-500/10 text-red-500" :
                           "bg-amber-500/10 text-amber-500"
                        )}>
                           {winner.verification_status}
                        </div>
                        <p className={cn(
                           "text-[10px] font-black uppercase tracking-widest block",
                           winner.payout_status === 'paid' ? "text-emerald-500" : "text-zinc-600"
                        )}>
                           Payout: {winner.payout_status}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <div className="flex items-center justify-end gap-2">
                          {winner.verification_status === 'pending' && (
                             <>
                                <button 
                                  onClick={() => handleVerify(winner.id, 'approve')}
                                  disabled={processingId === winner.id}
                                  className="p-2 hover:bg-emerald-500/10 rounded-lg text-zinc-500 hover:text-emerald-500 transition-all"
                                  title="Approve Claim"
                                >
                                  {processingId === winner.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                                </button>
                                <button 
                                  onClick={() => handleVerify(winner.id, 'reject')}
                                  disabled={processingId === winner.id}
                                  className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-500 hover:text-red-500 transition-all"
                                  title="Reject Claim"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                             </>
                          )}
                          {winner.verification_status === 'approved' && winner.payout_status === 'pending' && (
                             <button 
                               onClick={() => handlePayout(winner.id)}
                               disabled={processingId === winner.id}
                               className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-black rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all shadow-lg shadow-emerald-500/20"
                             >
                               {processingId === winner.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <CreditCard className="w-3 h-3" />}
                               Pay Now
                             </button>
                          )}
                       </div>
                    </td>
                  </tr>
                ))
             )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
