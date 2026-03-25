import { createAdminClient } from '@/lib/supabase/admin'
import { getAdminUser, handleAuthError } from '@/lib/auth'
import { 
  randomDraw, 
  weightedDraw, 
  matchScores, 
  calculatePrizePool, 
  distributePrizes 
} from '@/lib/drawEngine'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    // 1. Authenticate Admin
    await getAdminUser()
    const supabase = createAdminClient()

    const { month, year, algorithmType } = await req.json()

    if (!month || !year || !algorithmType) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // 2. Fetch Active Subscribers
    const { data: subscribers, error: subError } = await supabase
      .from('users')
      .select('id, subscription_plan')
      .eq('subscription_status', 'active')

    if (subError) throw subError
    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json({ error: 'No active subscribers found' }, { status: 400 })
    }

    // 3. Fetch All Scores for Active Subscribers
    // (Note: DB trigger ensures max 5 scores per user)
    const { data: allScores, error: scoreError } = await supabase
      .from('scores')
      .select('user_id, score')
      .in('user_id', subscribers.map(s => s.id))

    if (scoreError) throw scoreError

    // 4. Prepare Engine Input
    const planBreakdown = {
      monthly: subscribers.filter(s => s.subscription_plan === 'monthly').length,
      yearly: subscribers.filter(s => s.subscription_plan === 'yearly').length
    }

    // Group user scores
    const userScoresMap: Record<string, number[]> = {}
    subscribers.forEach(s => userScoresMap[s.id] = [])
    allScores?.forEach(s => {
      userScoresMap[s.user_id].push(s.score)
    })

    const allScoresFlattened = allScores?.map(s => s.score) || []

    // 5. Run Draw Logic
    let drawnNumbers: number[]
    if (algorithmType === 'random') {
      drawnNumbers = randomDraw()
    } else if (algorithmType === 'weighted_least') {
      drawnNumbers = weightedDraw(allScoresFlattened, 'least_common')
    } else if (algorithmType === 'weighted_most') {
      drawnNumbers = weightedDraw(allScoresFlattened, 'most_common')
    } else {
      return NextResponse.json({ error: 'Invalid algorithm type' }, { status: 400 })
    }

    // Calculate prize pool (TODO: Fetch jackpot carryover from last month's draw)
    // For now, assume 0 carryover or fetch latest published draw
    const { data: lastDraw } = await supabase
      .from('draws')
      .select('jackpot_amount')
      .eq('status', 'published')
      .order('year', { ascending: false })
      .order('month', { ascending: false })
      .limit(1)
      .single()

    const jackpotCarryover = Number(lastDraw?.jackpot_amount || 0)
    const pools = calculatePrizePool(planBreakdown, jackpotCarryover)

    // Match scores for everyone
    const entries = subscribers.map(s => {
      const { matchCount, tier } = matchScores(userScoresMap[s.id], drawnNumbers)
      return {
        userId: s.id,
        userScores: userScoresMap[s.id],
        matchCount,
        tier
      }
    })

    // Distribute prizes
    const { results, jackpotRolls, jackpotAmount } = distributePrizes(
      entries.map(e => ({ userId: e.userId, tier: e.tier })),
      pools
    )

    // 6. Persist Simulation (UPSERT into draws)
    const { data: draw, error: drawError } = await supabase
      .from('draws')
      .upsert({
        month,
        year,
        drawn_numbers: drawnNumbers,
        status: 'simulation',
        jackpot_amount: jackpotAmount,
        jackpot_carried_forward: jackpotCarryover,
        algorithm_type: algorithmType,
        subscriber_count: subscribers.length,
        total_pool: pools.totalPool
      }, { onConflict: 'month,year' })
      .select()
      .single()

    if (drawError) throw drawError

    // 7. Clear old simulation entries and insert new ones
    await supabase.from('draw_entries').delete().eq('draw_id', draw.id)

    const drawEntries = entries.map(e => ({
      draw_id: draw.id,
      user_id: e.userId,
      user_scores: e.userScores,
      match_count: e.matchCount,
      prize_tier: e.tier,
      prize_amount: results.find(r => r.userId === e.userId)?.prizeAmount || 0
    }))

    const { error: entriesError } = await supabase.from('draw_entries').insert(drawEntries)
    if (entriesError) throw entriesError

    // 8. Return Summary
    return NextResponse.json({
      draw,
      summary: {
        totalWinners: results.length,
        fiveMatchCount: entries.filter(e => e.tier === 'five_match').length,
        fourMatchCount: entries.filter(e => e.tier === 'four_match').length,
        threeMatchCount: entries.filter(e => e.tier === 'three_match').length,
        jackpotRolls,
        jackpotAmount
      }
    })

  } catch (error) {
    return handleAuthError(error)
  }
}
