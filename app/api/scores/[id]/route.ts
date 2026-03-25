import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { requireSubscription } from '@/lib/requireSubscription'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const updateScoreSchema = z.object({
  score: z.number().int().min(1).max(45).optional(),
  scored_at: z.string().refine((date) => {
    const d = new Date(date)
    return !isNaN(d.getTime()) && d <= new Date()
  }, { message: "Date cannot be in the future and must be valid" }).optional()
})

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getAuthenticatedUser()
    await requireSubscription(user)

    const id = params.id
    const body = await req.json()
    const validatedData = updateScoreSchema.parse(body)

    const supabase = createClient()

    // Verify ownership and existence
    const { data: existingScore, error: fetchError } = await supabase
      .from('scores')
      .select('id, user_id')
      .eq('id', id)
      .single()

    if (fetchError || !existingScore) {
      return NextResponse.json({ error: 'Score not found' }, { status: 404 })
    }

    if (existingScore.user_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Update
    const { data: updatedScore, error: updateError } = await supabase
      .from('scores')
      .update({
        ...(validatedData.score && { score: validatedData.score }),
        ...(validatedData.scored_at && { scored_at: validatedData.scored_at })
      })
      .eq('id', id)
      .select()
      .single()

    if (updateError) throw updateError

    return NextResponse.json(updatedScore)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 })
    }
    if (error instanceof Error && (error as { status?: number }).status === 403) {
      return NextResponse.json({ error: error.message }, { status: 403 })
    }
    return handleAuthError(error)
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getAuthenticatedUser()
    await requireSubscription(user)

    const id = params.id
    const supabase = createClient()

    // Verify ownership
    const { data: existingScore, error: fetchError } = await supabase
      .from('scores')
      .select('id, user_id')
      .eq('id', id)
      .single()

    if (fetchError || !existingScore) {
      return NextResponse.json({ error: 'Score not found' }, { status: 404 })
    }

    if (existingScore.user_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Delete
    const { error: deleteError } = await supabase
      .from('scores')
      .delete()
      .eq('id', id)

    if (deleteError) throw deleteError

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof Error && (error as { status?: number }).status === 403) {
      return NextResponse.json({ error: error.message }, { status: 403 })
    }
    return handleAuthError(error)
  }
}
