import { createClient } from '@/lib/supabase/server'
import { getAdminUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    // 1. Authenticate Admin
    await getAdminUser()
    const supabase = createClient()

    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const payout = searchParams.get('payout')

    // 2. Fetch Winners with joins
    let query = supabase.from('winners').select(`
      *,
      users (email, full_name),
      draws (month, year, drawn_numbers),
      draw_entries (user_scores, match_count, prize_tier, prize_amount)
    `)

    if (status) query = query.eq('verification_status', status as 'pending' | 'approved' | 'rejected')
    if (payout) query = query.eq('payout_status', payout as 'pending' | 'paid')

    const { data: winners, error } = await query.order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json(winners)

  } catch (error) {
    return handleAuthError(error)
  }
}
