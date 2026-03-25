import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { z } from 'zod'

export async function GET() {
  try {
    const user = await getAuthenticatedUser()
    const supabase = createClient()

    const { data: profile, error } = await supabase
      .from('users')
      .select(`
        *,
        charity:charities (
          name,
          image_url
        )
      `)
      .eq('id', user.id)
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(profile)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        error: 'Validation failed',
        details: error.issues
      }, { status: 400 })
    }
    if (error instanceof Error && (error as { status?: number }).status === 403) {
      return NextResponse.json({ error: error.message }, { status: 403 })
    }
    return handleAuthError(error)
  }
}

const profileSchema = z.object({
  full_name: z.string().min(1, 'Full name is required').optional(),
  charity_id: z.string().uuid('Invalid charity ID format').nullable().optional(),
  charity_contribution_pct: z.number().min(10).max(100).optional(),
})

export async function PATCH(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    const supabase = createClient()

    const body = await request.json()
    const parsed = profileSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ 
        error: 'Validation failed', 
        details: parsed.error.issues 
      }, { status: 400 })
    }

    const { data: updatedUser, error } = await supabase
      .from('users')
      .update(parsed.data)
      .eq('id', user.id)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(updatedUser)
  } catch (error) {
    return handleAuthError(error)
  }
}
