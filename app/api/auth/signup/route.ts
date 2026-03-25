import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { sendWelcomeEmail } from '@/lib/email'

const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  full_name: z.string().min(1, 'Full name is required'),
  charity_id: z.string().uuid('Invalid charity ID format').optional().nullable(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = signupSchema.safeParse(body)
    
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
    }
    
    const { email, password, full_name, charity_id } = parsed.data

    const supabase = createClient()
    const supabaseAdmin = createAdminClient()

    // 1. Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name,
        },
      },
    })

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    if (!authData.user) {
      return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
    }

    // 2. Insert into public.users using admin client (bypasses RLS limits on INSERT)
    // Wait for the insertion to ensure the profile is fully established
    const { error: dbError } = await supabaseAdmin.from('users').insert({
      id: authData.user.id,
      email: email,
      full_name: full_name,
      charity_id: charity_id || null,
      role: 'subscriber',
      subscription_status: 'inactive',
    })

    if (dbError) {
      console.error('Error creating public.user profile:', dbError)
      if (dbError.code === '42501') {
        return NextResponse.json({ 
          error: 'Configuration Error: Database permission denied. Please ensure the SUPABASE_SERVICE_ROLE_KEY is correct in .env.local.' 
        }, { status: 500 })
      }
      return NextResponse.json({ error: 'Failed to create user profile' }, { status: 500 })
    } else {
      // 3. Send Welcome Email (Fire and forget or await)
      try {
        await sendWelcomeEmail(email, full_name)
      } catch (e) {
        console.error('Failed to send welcome email:', e)
      }
    }

    return NextResponse.json({
      user: authData.user,
      message: 'Check your email to confirm your account.',
    }, { status: 201 })
  } catch (error) {
    console.error('Signup handler error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
