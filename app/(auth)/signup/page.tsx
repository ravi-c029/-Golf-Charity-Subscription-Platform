import { createClient } from '@/lib/supabase/server'
import SignupForm from './form'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function SignupPage() {
  const supabase = createClient()
  
  // Fetch available charities
  const { data: charities } = await supabase
    .from('charities')
    .select('id, name')
    .order('name')

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-white font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-emerald-500 hover:text-emerald-400 transition-colors">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <SignupForm charities={charities || []} />
      </div>
    </div>
  )
}
