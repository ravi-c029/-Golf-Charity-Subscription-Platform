import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { requireSubscription } from '@/lib/requireSubscription'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const scoreSchema = z.object({
  score: z.number().int().min(1).max(45),
  scored_at: z.string().refine((date) => {
    const d = new Date(date)
    return !isNaN(d.getTime()) && d <= new Date()
  }, { message: "Date cannot be in the future and must be valid" })
})

export async function GET() {
  try {
    const user = await getAuthenticatedUser()
    await requireSubscription(user)

    const supabase = createClient()
    const { data: scores, error } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user.id)
      .order('scored_at', { ascending: false })
      .limit(5)

    if (error) throw error

    return NextResponse.json(scores)
  } catch (error) {
    if (error instanceof Error && (error as { status?: number }).status === 403) {
      return NextResponse.json({ error: error.message }, { status: 403 })
    }
    return handleAuthError(error)
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser()
    await requireSubscription(user)

    const body = await req.json()
    const validatedData = scoreSchema.parse(body)

    const supabase = createClient()
    
    // Insert new score
    const { error: insertError } = await supabase
      .from('scores')
      .insert({
        user_id: user.id,
        score: validatedData.score,
        scored_at: validatedData.scored_at
      })

    if (insertError) throw insertError

    // Fetch updated list (trigger handles deletion of oldest)
    const { data: updatedScores, error: fetchError } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user.id)
      .order('scored_at', { ascending: false })
      .limit(5)

    if (fetchError) throw fetchError

    return NextResponse.json(updatedScores)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ 
        error: 'Validation failed', 
        details: error.issues 
      }, { status: 400 })
    }
    if (error instanceof Error && (error as any).status === 403) {
       return NextResponse.json({ error: error.message }, { status: 403 })
    }
    return handleAuthError(error)
  }
}
