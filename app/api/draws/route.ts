import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = parseInt(searchParams.get('limit') || '12')
    const offset = parseInt(searchParams.get('offset') || '0')

    let user
    let isAdmin = false
    
    try {
      user = await getAuthenticatedUser()
      const supabase = createClient()
      const { data: profile } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single()
      isAdmin = profile?.role === 'admin'
    } catch {
      // Not logged in or guest
    }

    const supabase = createClient()
    let query = supabase.from('draws').select(`
      *,
      draw_entries!left (*)
    `)

    // Filter by status if not admin
    if (!isAdmin) {
      query = query.eq('status', 'published')
    }

    // Filter user entries if logged in and not admin
    if (user && !isAdmin) {
      query = query.eq('draw_entries.user_id', user.id)
    } else if (!isAdmin) {
      // If not logged in and not admin, don't return entries
      query = query.is('draw_entries.id', null)
    }

    const { data: draws, error } = await query
      .order('year', { ascending: false })
      .order('month', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error

    return NextResponse.json(draws)

  } catch (error) {
    return handleAuthError(error)
  }
}
