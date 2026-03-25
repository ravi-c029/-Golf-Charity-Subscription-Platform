import { createClient } from '@/lib/supabase/server'
import { getAdminUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    // 1. Authenticate Admin
    await getAdminUser()
    const supabase = createClient()

    // 2. Fetch Winner
    const { data: winner, error: fetchError } = await supabase
      .from('winners')
      .select('id, verification_status')
      .eq('id', id)
      .single()

    if (fetchError || !winner) {
      return NextResponse.json({ error: 'Winner not found' }, { status: 404 })
    }

    // 3. Validation: Only paid if approved
    if (winner.verification_status !== 'approved') {
      return NextResponse.json({ error: 'Winner must be approved before payout' }, { status: 400 })
    }

    // 4. Mark as Paid
    const { data: updated, error: updateError } = await supabase
      .from('winners')
      .update({ payout_status: 'paid' })
      .eq('id', id)
      .select()
      .single()

    if (updateError) throw updateError

    return NextResponse.json(updated)

  } catch (error) {
    return handleAuthError(error)
  }
}
