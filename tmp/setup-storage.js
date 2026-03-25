const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

async function setup() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing environment variables')
    process.exit(1)
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  console.log('Creating "winner-proofs" bucket...')
  const { data, error } = await supabase.storage.createBucket('winner-proofs', {
    public: false,
    fileSizeLimit: 5242880, // 5MB
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
  })

  if (error && error.message !== 'Bucket already exists') {
    console.error('Error creating bucket:', error.message)
  } else {
    console.log('Bucket "winner-proofs" is ready.')
  }
}

setup()
