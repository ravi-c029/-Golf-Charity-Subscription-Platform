import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import path from 'path'

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey)

async function seed() {
  console.log('🚀 Starting seed process...')

  // 1. Create Charities
  const charities = [
    {
      name: 'Green Fairways Foundation',
      description: 'Supporting youth development through golf and education in underserved communities.',
      image_url: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=400',
      website: 'https://example.org/green-fairways',
      is_featured: true
    },
    {
      name: 'Cardiac Care Trust',
      description: 'Funding life-saving heart surgeries and research for children across the UK.',
      image_url: 'https://images.unsplash.com/photo-1505751172107-1647f082e666?q=80&w=400',
      website: 'https://example.org/cardiac-care',
      is_featured: true
    },
    {
      name: 'Ocean Cleanse Initiative',
      description: 'Dedicated to removing plastic from our oceans and protecting marine biodiversity.',
      image_url: 'https://images.unsplash.com/photo-1484291470158-b8f8d608850d?q=80&w=400',
      website: 'https://example.org/ocean-cleanse',
      is_featured: false
    }
  ]

  console.log('Inserting charities...')
  const { data: charityData, error: charityError } = await supabase
    .from('charities')
    .upsert(charities, { onConflict: 'name' })
    .select()

  if (charityError) {
    console.error('Error seeding charities:', charityError)
    return
  }
  console.log(`✅ Seeded ${charityData.length} charities.`)

  const charityIds = charityData.map(c => c.id)

  // 2. Create Users
  const testUsers = [
    { email: 'admin@test.com', password: 'Admin1234!', full_name: 'Admin User', role: 'admin' },
    { email: 'user1@test.com', password: 'User1234!', full_name: 'John Subscriber', role: 'subscriber', charity_id: charityIds[0] },
    { email: 'user2@test.com', password: 'User1234!', full_name: 'Jane Golfer', role: 'subscriber', charity_id: charityIds[1] }
  ]

  for (const u of testUsers) {
    console.log(`Creating user: ${u.email}...`)
    
    // Create Auth User
    const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
      email: u.email,
      password: u.password,
      email_confirm: true,
      user_metadata: { full_name: u.full_name }
    })

    if (authError) {
      if (authError.message.includes('already registered')) {
        console.log(`User ${u.email} already exists, skipping...`)
        continue
      }
      console.error(`Error creating auth user ${u.email}:`, authError)
      continue
    }

    // Create Profile
    const { error: profileError } = await supabase
      .from('users')
      .upsert({
        id: authUser.user.id,
        email: u.email,
        full_name: u.full_name,
        role: u.role as any,
        subscription_status: u.role === 'admin' ? 'inactive' : 'active',
        subscription_plan: u.role === 'admin' ? null : 'monthly',
        charity_id: (u as any).charity_id || null
      })

    if (profileError) {
      console.error(`Error creating profile for ${u.email}:`, profileError)
      continue
    }

    // 3. Add Scores for subscribers
    if (u.role === 'subscriber') {
      console.log(`Adding scores for ${u.email}...`)
      const scores = [
        { user_id: authUser.user.id, score: 32, scored_at: new Date(Date.now() - 86400000 * 5).toISOString() },
        { user_id: authUser.user.id, score: 38, scored_at: new Date(Date.now() - 86400000 * 4).toISOString() },
        { user_id: authUser.user.id, score: 35, scored_at: new Date(Date.now() - 86400000 * 3).toISOString() },
        { user_id: authUser.user.id, score: 40, scored_at: new Date(Date.now() - 86400000 * 2).toISOString() },
        { user_id: authUser.user.id, score: 36, scored_at: new Date(Date.now() - 86400000 * 1).toISOString() }
      ]

      const { error: scoreError } = await supabase.from('scores').insert(scores)
      if (scoreError) console.error(`Error seeding scores for ${u.email}:`, scoreError)
    }
  }

  console.log('🎉 Seeding complete!')
}

seed()
