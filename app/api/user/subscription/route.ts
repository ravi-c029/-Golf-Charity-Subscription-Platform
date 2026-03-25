import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { stripe } from '@/lib/stripe'
import Stripe from 'stripe'

export async function GET() {
  try {
    const user = await getAuthenticatedUser()
    const supabase = createClient()

    const { data: profile, error } = await supabase
      .from('users')
      .select('subscription_status, subscription_plan, stripe_subscription_id')
      .eq('id', user.id)
      .single()

    if (error || !profile) {
      return NextResponse.json({ error: error?.message || 'Profile not found' }, { status: 400 })
    }

    const subscriptionData = {
      status: profile.subscription_status,
      plan: profile.subscription_plan,
      current_period_end: null as number | null,
      cancel_at_period_end: false,
    }

    if (profile.stripe_subscription_id && stripe) {
      try {
        const subscription = await stripe.subscriptions.retrieve(profile.stripe_subscription_id) as any
        
        subscriptionData.current_period_end = subscription.current_period_end
        subscriptionData.cancel_at_period_end = subscription.cancel_at_period_end
      } catch (stripeError) {
        console.error('Stripe retrieval error:', stripeError)
        // If Stripe fails, we still return what we have from DB
      }
    }

    return NextResponse.json(subscriptionData)
  } catch (error) {
    return handleAuthError(error)
  }
}
