import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser } from '@/lib/auth'

export default async function DrawHistoryPage() {
  const user = await getAuthenticatedUser()
  const supabase = createClient()

  const { data: entries, error } = await supabase
    .from('draw_entries')
    .select(`
      *,
      draws (month, year, drawn_numbers, status)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) throw error

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'five_match': return 'text-amber-400 bg-amber-400/10 border-amber-400/20'
      case 'four_match': return 'text-zinc-300 bg-zinc-400/10 border-zinc-400/20'
      case 'three_match': return 'text-orange-400 bg-orange-400/10 border-orange-400/20'
      default: return 'text-zinc-500 bg-zinc-500/10 border-zinc-500/20'
    }
  }

  const getTierLabel = (tier: string) => {
    return tier.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Draw History</h1>
        <p className="text-zinc-400">View your past draw participations and results.</p>
      </header>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Draw Date</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Your Scores</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Draw Numbers</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500 text-center">Matches</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Prize Tier</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500 text-right">Prize</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {entries?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                    No draw history found. Enter scores to participate in next month&apos;s draw!
                  </td>
                </tr>
              ) : (
                entries?.map((entry) => (
                  <tr key={entry.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="font-medium text-zinc-200">
                        {new Date(entry.draws.year, entry.draws.month - 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1.5">
                        {entry.user_scores.map((s: number, i: number) => (
                          <span key={i} className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 text-xs text-zinc-400">
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        {entry.draws.drawn_numbers.map((n: number, i: number) => (
                          <span key={i} className="w-7 h-7 flex items-center justify-center rounded-full border border-emerald-500/30 text-xs text-emerald-400 font-bold">
                            {n}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-xl font-bold">{entry.match_count}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${getTierColor(entry.prize_tier)}`}>
                        {getTierLabel(entry.prize_tier)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`font-bold ${entry.prize_amount > 0 ? 'text-emerald-400' : 'text-zinc-600'}`}>
                        {entry.prize_amount > 0 ? `£${entry.prize_amount.toFixed(2)}` : '-'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
