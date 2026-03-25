import { createClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    const user = await getAuthenticatedUser()
    const supabase = createClient()

    // 1. Get user's stripe_subscription_id
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('stripe_subscription_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.stripe_subscription_id) {
      return NextResponse.json({ error: 'No active subscription found' }, { status: 404 })
    }

    // 2. Cancel subscription at period end in Stripe
    if (!stripe) {
      throw new Error('Stripe API not configured')
    }

    await stripe.subscriptions.update(
      profile.stripe_subscription_id,
      { cancel_at_period_end: true }
    )

    // 3. Update local user status
    // Note: We mark it as 'cancelled' locally based on user request, 
    // although technically it's still active until the end of the period.
    const { error: updateError } = await supabase
      .from('users')
      .update({ subscription_status: 'cancelled' })
      .eq('id', user.id)

    if (updateError) {
      console.error('Error updating user status on cancellation:', updateError)
      return NextResponse.json({ error: 'Failed to update user status' }, { status: 500 })
    }

    return NextResponse.json({ 
      message: 'Subscription will be cancelled at the end of the current period.'
    })
  } catch (error) {
    return handleAuthError(error)
  }
}
