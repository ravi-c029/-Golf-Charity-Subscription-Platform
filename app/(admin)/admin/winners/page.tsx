import { createAdminClient } from '@/lib/supabase/admin'
import WinnerVerificationQueue from '@/components/admin/WinnerVerificationQueue'

export default async function AdminWinnersPage() {
  const supabase = createAdminClient()

  // Fetch winners with all necessary relations
  const { data: winners, error } = await supabase
    .from('winners')
    .select(`
      *,
      users (full_name, email),
      draws (month, year),
      draw_entries (prize_amount, prize_tier, user_scores)
    `)
    .order('created_at', { ascending: false })

  if (error) throw error

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black tracking-tight mb-2">Winner Verification</h1>
        <p className="text-zinc-500">Review claims, verify proof, and authorize prize payouts.</p>
      </header>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden">
        <WinnerVerificationQueue initialWinners={winners || []} />
      </div>
    </div>
  )
}
