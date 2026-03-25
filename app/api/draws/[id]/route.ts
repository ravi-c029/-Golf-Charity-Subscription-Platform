import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'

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

    // Fetch draw
    let query = supabase.from('draws').select(`
      *,
      draw_entries (*)
    `).eq('id', id)

    // Visibility rules
    if (!isAdmin) {
      query = query.eq('status', 'published')
    }

    const { data: draw, error } = await query.single()

    if (error || !draw) {
      return NextResponse.json({ error: 'Draw not found or access denied' }, { status: 404 })
    }

    // If not admin, filter entries to only the user's
    if (!isAdmin && draw.draw_entries) {
      (draw as any).draw_entries = draw.draw_entries.filter((e: any) => e.user_id === user.id)
    }

    return NextResponse.json(draw)

  } catch (error) {
    return handleAuthError(error)
  }
}
