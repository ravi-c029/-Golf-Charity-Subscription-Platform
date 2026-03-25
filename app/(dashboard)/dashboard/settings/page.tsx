import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser } from '@/lib/auth'
import SettingsForm from '@/components/settings/SettingsForm'

export default async function SettingsPage() {
  const user = await getAuthenticatedUser()
  const supabase = createClient()

  // Fetch user profile and all charities
  const [
    { data: profile },
    { data: charities }
  ] = await Promise.all([
    supabase.from('users').select('*').eq('id', user.id).single(),
    supabase.from('charities').select('*').order('name')
  ])

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-zinc-400">Manage your profile, charity preferences, and subscription.</p>
      </header>

      <div className="max-w-2xl">
        <SettingsForm 
          initialData={profile} 
          charities={charities || []} 
        />
      </div>
    </div>
  )
}
