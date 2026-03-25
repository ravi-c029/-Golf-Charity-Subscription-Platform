import { createAdminClient } from '@/lib/supabase/admin'
import DrawController from '@/components/admin/DrawController'

import { cn } from '@/lib/utils'

export default async function AdminDrawsPage() {
  const supabase = createAdminClient()

  // Fetch past draws
  const { data: pastDraws, error } = await supabase
    .from('draws')
    .select('*')
    .order('year', { ascending: false })
    .order('month', { ascending: false })

  if (error) throw error

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight mb-2">Draw Control Center</h1>
        <p className="text-zinc-500">Configure and execute monthly lottery draws.</p>
      </header>

      <section className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-8">
        <DrawController />
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-bold px-2">Draw History</h2>
        <div className="table-container">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Date</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Numbers</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-center">Prize Pool</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Status</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {pastDraws?.map((draw) => (
                <tr key={draw.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 font-bold">
                    {new Date(draw.year, draw.month - 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1.5">
                      {draw.drawn_numbers.map((n: number, i: number) => (
                        <span key={i} className="w-7 h-7 flex items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold border border-emerald-500/20">
                          {n}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-medium">£{draw.total_pool.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider",
                      draw.status === 'published' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                    )}>
                      {draw.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs font-bold text-zinc-500 hover:text-white transition-colors">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
