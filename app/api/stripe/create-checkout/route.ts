import { createClient } from '@/lib/supabase/server'
import { stripe, getPriceId } from '@/lib/stripe'
import { getAuthenticatedUser, handleAuthError } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser()
    const { plan } = await req.json()

    if (!plan || (plan !== 'monthly' && plan !== 'yearly')) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }

    // --- DEV BYPASS ---
    // If Stripe is not configured (e.g. no API key), we do a Mock Success update
    if (!stripe) {
      console.warn('STRIPE_SECRET_KEY missing. Performing mock success update.')
      const supabase = createClient()
      
      const { error: updateError } = await supabase
        .from('users')
        .update({ 
          subscription_status: 'active',
          subscription_plan: plan,
          stripe_subscription_id: 'mock_sub_' + Math.random().toString(36).substr(2, 9)
        })
        .eq('id', user.id)

      if (updateError) {
        throw new Error('Failed to perform mock checkout: ' + updateError.message)
      }

      return NextResponse.json({ 
        url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?subscribed=true&mock=true` 
      })
    }
    // -------------------

    const priceId = getPriceId(plan)
    if (!priceId) {
      return NextResponse.json({ error: 'Price ID not found' }, { status: 500 })
    }

    const supabase = createClient()
    
    // 1. Get user profile from our database
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('stripe_customer_id, email')
      .eq('id', user.id)
      .single()

    if (profileError || !profile) {
      return NextResponse.json({ error: 'User profile not found' }, { status: 404 })
    }

    let stripeCustomerId = profile.stripe_customer_id

    // 2. Create Stripe customer if they don't have one
    if (!stripeCustomerId) {
      const customer = await stripe!.customers.create({
        email: user.email,
        metadata: {
          supabase_user_id: user.id
        }
      })
      stripeCustomerId = customer.id

      // Update user with stripe_customer_id
      const { error: updateError } = await supabase
        .from('users')
        .update({ stripe_customer_id: stripeCustomerId })
        .eq('id', user.id)

      if (updateError) {
        console.error('Error updating user stripe_customer_id:', updateError)
        // We continue anyway as we have the customer ID for the session
      }
    }

    // 3. Create Checkout Session
    const session = await stripe!.checkout.sessions.create({
      customer: stripeCustomerId,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?subscribed=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscribe`,
      metadata: {
        supabase_user_id: user.id,
        plan: plan
      },
      allow_promotion_codes: true,
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: error.message || 'Checkout failed' }, { status: 500 })
  }
}
