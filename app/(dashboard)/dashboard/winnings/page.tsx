import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser } from '@/lib/auth'
import { Coins, AlertCircle, CheckCircle2, Upload, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import WinnerProofUpload from '@/components/winners/WinnerProofUpload'

export default async function WinningsPage() {
  const user = await getAuthenticatedUser()
  const supabase = createClient()

  const { data: winners, error } = await supabase
    .from('winners')
    .select(`
      *,
      draws (month, year),
      draw_entries (prize_amount, prize_tier)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) throw error

  const totalWinnings = winners?.reduce((sum, w) => sum + (w.draw_entries?.prize_amount || 0), 0) || 0

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Winnings</h1>
          <p className="text-zinc-400">Track your prizes and claim your rewards.</p>
        </div>
        <div className="px-8 py-5 bg-[#0a0a0a] border border-emerald-500/20 rounded-2xl flex items-center gap-6">
          <div className="p-3 bg-emerald-500/10 rounded-xl">
            <Coins className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Total Won</p>
            <p className="text-4xl font-black text-white">£{totalWinnings.toFixed(2)}</p>
          </div>
        </div>
      </header>

      <div className="space-y-6">
        <h2 className="text-xl font-bold">Rewards & Claims</h2>
        {winners?.length === 0 ? (
          <div className="p-12 bg-[#0a0a0a] border border-dashed border-white/10 rounded-3xl text-center">
            <Coins className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500 font-medium">No winnings yet. Keep entering scores for your chance to win!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {winners?.map((winner) => (
              <div key={winner.id} className="p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold">
                      {new Date(winner.draws.year, winner.draws.month - 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })} Draw
                    </span>
                    <span className="text-2xl font-black text-emerald-400">£{winner.draw_entries.prize_amount.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-xs text-zinc-500">Status:</p>
                      <div className="flex items-center gap-1.5">
                        {winner.verification_status === 'approved' ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        ) : winner.verification_status === 'rejected' ? (
                          <AlertCircle className="w-3 h-3 text-red-500" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                        )}
                        <span className="text-xs font-bold uppercase">
                          {winner.verification_status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-xs text-zinc-500">Payout:</p>
                      <span className={`text-xs font-bold uppercase ${winner.payout_status === 'paid' ? 'text-emerald-500' : 'text-amber-500'}`}>
                        {winner.payout_status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-auto min-w-[280px]">
                  {winner.verification_status === 'pending' && !winner.proof_url ? (
                    <WinnerProofUpload winnerId={winner.id} />
                  ) : (
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
                      <p className="text-sm text-zinc-400 font-medium">Proof of Win</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-zinc-500">Document submitted</span>
                        {winner.proof_url && (
                          <Link 
                            href={`/api/winners/${winner.id}/proof`} // We could add a proxy route or direct signed URL
                            className="text-xs text-emerald-500 hover:underline flex items-center gap-1"
                          >
                            View <ExternalLink className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                      {winner.admin_notes && (
                        <div className="pt-3 border-t border-white/5">
                          <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Admin Notes</p>
                          <p className="text-xs text-red-400 italic">&quot;{winner.admin_notes}&quot;</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
