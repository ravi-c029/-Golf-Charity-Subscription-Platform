import { createAdminClient } from '../lib/supabase/admin'

async function setup() {
  const supabase = createAdminClient()

  console.log('Creating "winner-proofs" bucket...')
  const { data, error } = await supabase.storage.createBucket('winner-proofs', {
    public: false,
    fileSizeLimit: 5242880, // 5MB
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
  })

  if (error && error.message !== 'Bucket already exists') {
    console.error('Error creating bucket:', error)
  } else {
    console.log('Bucket "winner-proofs" is ready.')
  }

  // Note: Storage RLS policies usually need to be set via SQL in the Supabase Dashboard 
  // or via a migration. I'll provide the SQL in the comments here for reference.
  /*
  -- 1. Allow subscribers to upload to their own winner folder
  CREATE POLICY "Winners can upload own proof"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'winner-proofs' AND
    (storage.foldername(name))[1] = 'winners' AND
    (storage.foldername(name))[2] = (SELECT id::text FROM winners WHERE user_id = auth.uid() LIMIT 1)
  );

  -- 2. Allow admins to read all proofs
  CREATE POLICY "Admins can read all proofs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'winner-proofs' AND
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
  );

  -- 3. Allow owners to read their own proof
  CREATE POLICY "Winners can read own proof"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'winner-proofs' AND
    (storage.foldername(name))[1] = 'winners' AND
    (storage.foldername(name))[2] = (SELECT id::text FROM winners WHERE user_id = auth.uid() LIMIT 1)
  );
  */
}

setup()
