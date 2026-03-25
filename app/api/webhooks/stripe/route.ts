import { stripe } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/admin'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { sendSubscriptionConfirmationEmail } from '@/lib/email'

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get('stripe-signature') as string

  let event: Stripe.Event

  if (!stripe) {
    return NextResponse.json({ error: 'Stripe API not configured' }, { status: 500 })
  }

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error(`Webhook signature verification failed: ${message}`)
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 })
  }

  const supabase = createAdminClient()

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const metadata = session.metadata
        const supabaseUserId = metadata?.supabase_user_id
        const plan = metadata?.plan as 'monthly' | 'yearly'

        if (!supabaseUserId || !plan) {
          console.error('Missing metadata in checkout.session.completed')
          break
        }

        // Fetch user info for email
        const { data: userData } = await supabase
          .from('users')
          .select('email, full_name')
          .eq('id', supabaseUserId)
          .single()

        await supabase
          .from('users')
          .update({
            stripe_subscription_id: session.subscription as string,
            subscription_status: 'active',
            subscription_plan: plan
          })
          .eq('id', supabaseUserId)

        if (userData?.email) {
          try {
            await sendSubscriptionConfirmationEmail(
              userData.email,
              userData.full_name || 'Subscriber',
              plan
            )
          } catch (e) {
            console.error('Failed to send subscription confirmation email:', e)
          }
        }
        break
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        const status = subscription.status
        
        // Map Stripe status to our status
        let dbStatus: 'active' | 'inactive' | 'lapsed' | 'cancelled' = 'inactive'
        if (status === 'active') dbStatus = 'active'
        else if (status === 'past_due' || status === 'unpaid') dbStatus = 'lapsed'
        else if (status === 'canceled') dbStatus = 'cancelled'

        await supabase
          .from('users')
          .update({ subscription_status: dbStatus })
          .eq('stripe_subscription_id', subscription.id)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription

        await supabase
          .from('users')
          .update({
            subscription_status: 'cancelled',
            stripe_subscription_id: null
          })
          .eq('stripe_subscription_id', subscription.id)
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        const customerId = invoice.customer as string

        await supabase
          .from('users')
          .update({ subscription_status: 'lapsed' })
          .eq('stripe_customer_id', customerId)

        // TODO: Send email notification to user about failed payment
        break
      }

      default:
        break
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook handler error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
