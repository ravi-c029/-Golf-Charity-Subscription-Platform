import { createAdminClient } from '@/lib/supabase/admin'
import { getAdminUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { sendWinnerNotificationEmail, sendDrawResultsEmail } from '@/lib/email'

export async function POST(req: Request) {
  try {
    // 1. Authenticate Admin
    await getAdminUser()
    const supabase = createAdminClient()

    const { drawId } = await req.json()

    if (!drawId) {
      return NextResponse.json({ error: 'Missing drawId' }, { status: 400 })
    }

    // 2. Verify Draw Existence and Status
    const { data: draw, error: fetchError } = await supabase
      .from('draws')
      .select('*')
      .eq('id', drawId)
      .single()

    if (fetchError || !draw) {
      return NextResponse.json({ error: 'Draw not found' }, { status: 404 })
    }

    if (draw.status !== 'simulation') {
      return NextResponse.json({ error: 'Draw is already published or invalid state' }, { status: 400 })
    }

    // 3. Update Status to Published
    const { error: updateError } = await supabase
      .from('draws')
      .update({ status: 'published' })
      .eq('id', drawId)

    if (updateError) throw updateError

    // 4. Migrate Winners to winners table
    const { data: winningEntries, error: entryError } = await supabase
      .from('draw_entries')
      .select('id, user_id, prize_tier')
      .eq('draw_id', drawId)
      .neq('prize_tier', 'none')

    if (entryError) throw entryError

    if (winningEntries && winningEntries.length > 0) {
      const winnersData = winningEntries.map(entry => ({
        draw_entry_id: entry.id,
        user_id: entry.user_id,
        draw_id: drawId as string,
        verification_status: 'pending' as 'pending' | 'approved' | 'rejected',
        payout_status: 'pending' as 'pending' | 'paid'
      }))

      const { error: winnerInsertError } = await supabase
        .from('winners')
        .insert(winnersData)

      if (winnerInsertError) throw winnerInsertError
    }

    // 5. Trigger Email Notifications
    const { data: allEntries, error: allEntriesError } = await supabase
      .from('draw_entries')
      .select(`
        prize_tier,
        prize_amount,
        user_id,
        user:user_id (email, full_name),
        user_scores
      `)
      .eq('draw_id', drawId)

    if (!allEntriesError && allEntries) {
      console.log(`Sending notifications to ${allEntries.length} participants...`)
      
      const drawMonthStr = new Date(draw.year, draw.month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })

      for (const entry of allEntries) {
        const user = (entry as any).user
        if (!user?.email) continue

        // Send general result email to everyone
        try {
          await sendDrawResultsEmail(
            user.email,
            user.full_name,
            entry.prize_tier === 'five_match' ? 5 : 
            entry.prize_tier === 'four_match' ? 4 : 
            entry.prize_tier === 'three_match' ? 3 : 0,
            draw.drawn_numbers,
            entry.user_scores
          )
        } catch (e) {
          console.error(`Failed to send result email to ${user.email}:`, e)
        }

        // If winner, send notification
        if (entry.prize_tier !== 'none') {
          try {
            await sendWinnerNotificationEmail(
              user.email,
              user.full_name,
              entry.prize_amount,
              drawMonthStr,
              entry.prize_tier
            )
          } catch (e) {
            console.error(`Failed to send winner email to ${user.email}:`, e)
          }
        }
      }
    }

    return NextResponse.json({ 
      published: true, 
      winnerCount: winningEntries?.length || 0 
    })

  } catch (error) {
    return handleAuthError(error)
  }
}
