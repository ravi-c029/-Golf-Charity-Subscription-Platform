import { createAdminClient } from '@/lib/supabase/admin'
import AdminUserTable from '@/components/admin/AdminUserTable'

export default async function AdminUsersPage() {
  const supabase = createAdminClient()

  // Fetch initial users with relevant joins
  const { data: users, error } = await supabase
    .from('users')
    .select(`
      *,
      charities (name),
      scores (id)
    `)
    .order('created_at', { ascending: false })

  if (error) throw error

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight mb-2">User Management</h1>
          <p className="text-zinc-500">Oversee all registered subscribers and their platform status.</p>
        </div>
      </header>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden">
        <AdminUserTable initialUsers={users || []} />
      </div>
    </div>
  )
}
