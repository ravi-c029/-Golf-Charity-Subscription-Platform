import { createAdminClient } from '@/lib/supabase/admin'
import CharityManager from '@/components/admin/CharityManager'

export default async function AdminCharitiesPage() {
  const supabase = createAdminClient()

  // Fetch charities with subscriber counts
  const { data: charities, error } = await supabase
    .from('charities')
    .select(`
      *,
      users (id)
    `)
    .order('name')

  if (error) throw error

  // Process subscriber counts
  const charitiesWithCounts = charities?.map(c => ({
    ...c,
    subscriber_count: c.users?.length || 0
  }))

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black tracking-tight mb-2">Charity Management</h1>
        <p className="text-zinc-500">Manage partner organizations and featured charities.</p>
      </header>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden">
        <CharityManager initialCharities={charitiesWithCounts || []} />
      </div>
    </div>
  )
}
