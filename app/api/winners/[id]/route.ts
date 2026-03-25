import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getAuthenticatedUser, getAdminUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { sendVerificationResultEmail } from '@/lib/email'

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    const user = await getAuthenticatedUser()
    const supabase = createClient()

    // Get user role
    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    const isAdmin = profile?.role === 'admin'

    // Fetch winner
    const { data: winner, error } = await supabase
      .from('winners')
      .select(`
        *,
        users (email, full_name),
        draws (month, year, drawn_numbers),
        draw_entries (user_scores, match_count, prize_tier, prize_amount)
      `)
      .eq('id', id)
      .single()

    if (error || !winner) {
      return NextResponse.json({ error: 'Winner record not found' }, { status: 404 })
    }

    // Authorization check
    if (!isAdmin && winner.user_id !== user.id) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 })
    }

    return NextResponse.json(winner)

  } catch (error) {
    return handleAuthError(error)
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    const user = await getAuthenticatedUser()
    const supabase = createClient()

    // Get user role
    const { data: profile } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    const isAdmin = profile?.role === 'admin'

    // 1. Fetch Winner Record
    const { data: winner, error: fetchError } = await supabase
      .from('winners')
      .select('id, user_id, verification_status')
      .eq('id', id)
      .single()

    if (fetchError || !winner) {
      return NextResponse.json({ error: 'Winner not found' }, { status: 404 })
    }

    // 2. Handle Multipart (Subscriber Proof Upload)
    const contentType = req.headers.get('content-type') || ''
    if (contentType.includes('multipart/form-data')) {
      if (winner.user_id !== user.id) {
        return NextResponse.json({ error: 'You are not the winner of this entry' }, { status: 403 })
      }

      const formData = await req.formData()
      const file = formData.get('proof_image') as File
      if (!file) {
        return NextResponse.json({ error: 'No proof image provided' }, { status: 400 })
      }

      // Upload to Storage
      const extension = file.name.split('.').pop()
      const path = `winners/${id}/${Date.now()}.${extension}`
      
      const { error: uploadError } = await supabase.storage
        .from('winner-proofs')
        .upload(path, file)

      if (uploadError) throw uploadError

      // Update winner record
      const { data: updated, error: updateError } = await supabase
        .from('winners')
        .update({ proof_url: path })
        .eq('id', id)
        .select()
        .single()

      if (updateError) throw updateError
      return NextResponse.json(updated)
    }

    // 3. Handle Admin Actions
    if (isAdmin) {
      const { action, admin_notes } = await req.json()
      
      let status: 'approved' | 'rejected' = 'approved'
      if (action === 'reject') status = 'rejected'
      else if (action === 'approve') status = 'approved'
      else return NextResponse.json({ error: 'Invalid action' }, { status: 400 })

      const { data: updated, error: updateError } = await supabase
        .from('winners')
        .update({ 
          verification_status: status,
          admin_notes 
        })
        .eq('id', id)
        .select(`
          *,
          users (email, full_name)
        `)
        .single()

      if (updateError) throw updateError

      // Send email notification
      const winnerUser = (updated as any)?.users
      if (winnerUser?.email) {
        try {
          await sendVerificationResultEmail(
            winnerUser.email,
            winnerUser.full_name,
            status === 'approved',
            admin_notes
          )
        } catch (e) {
          console.error('Failed to send verification email:', e)
        }
      }

      return NextResponse.json(updated)
    }

    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })

  } catch (error) {
    return handleAuthError(error)
  }
}
