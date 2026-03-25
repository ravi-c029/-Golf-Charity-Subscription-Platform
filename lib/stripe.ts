import Stripe from 'stripe'

// Initialize Stripe if API key is present
const apiKey = process.env.STRIPE_SECRET_KEY
export const stripe = apiKey ? new Stripe(apiKey, {
  apiVersion: '2024-04-10' as any,
  appInfo: {
    name: 'Golf Charity Platform',
    version: '0.1.0',
  },
}) : null

export function getPriceId(plan: 'monthly' | 'yearly') {
  if (plan === 'monthly') return process.env.STRIPE_MONTHLY_PRICE_ID
  if (plan === 'yearly') return process.env.STRIPE_YEARLY_PRICE_ID
  return null
}
