import { createClient } from './supabase/server'
import { User } from '@supabase/supabase-js'

export async function requireSubscription(user: User) {
  const supabase = createClient()
  const { data: profile } = await supabase
    .from('users')
    .select('subscription_status')
    .eq('id', user.id)
    .single()

  if (profile?.subscription_status !== 'active') {
    const error = new Error('Active subscription required')
    Object.assign(error, { status: 403 })
    throw error
  }

  return profile
}
