import { createAdminClient } from '@/lib/supabase/admin'
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  ArrowUp, 
  ArrowDown,
  Activity
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default async function AdminAnalyticsPage() {
  const supabase = createAdminClient()

  // Fetch data for analytics
  const [
    { data: draws },
    { data: charities },
    { count: totalUsers }
  ] = await Promise.all([
    supabase.from('draws').select('*').order('year').order('month'),
    supabase.from('charities').select('id, name, users(id)'),
    supabase.from('users').select('id', { count: 'exact' })
  ])

  // Process data for charts
  const drawStats = draws?.map(d => ({
    label: `${new Date(d.year, d.month - 1).toLocaleString('default', { month: 'short' })}`,
    prize: d.prize_pool,
    charity: d.prize_pool * 0.1 // placeholder ratio
  })) || []

  const charityStats = charities?.map(c => ({
    name: c.name,
    count: c.users?.length || 0
  })).sort((a, b) => b.count - a.count) || []

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight mb-2">Platform Analytics</h1>
        <p className="text-zinc-500">Comprehensive insights into growth, engagement, and social impact.</p>
      </header>

      {/* High Level Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl relative overflow-hidden group">
           <div className="absolute top-[-5%] right-[-5%] w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full group-hover:bg-emerald-500/20 transition-all" />
           <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-2 text-zinc-500 text-sm font-bold uppercase tracking-widest">
                 <TrendingUp className="w-4 h-4" />
                 Engagement Rate
              </div>
              <div>
                 <p className="text-5xl font-black">78.4%</p>
                 <p className="text-xs text-emerald-500 flex items-center gap-1 mt-2 font-bold uppercase tracking-wider">
                    <ArrowUp className="w-3 h-3" />
                    +12% vs last month
                 </p>
              </div>
           </div>
        </div>

        <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl relative overflow-hidden group">
           <div className="absolute top-[-5%] right-[-5%] w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full group-hover:bg-indigo-500/20 transition-all" />
           <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-2 text-zinc-500 text-sm font-bold uppercase tracking-widest">
                 <Activity className="w-4 h-4" />
                 Avg. Subscription
              </div>
              <div>
                 <p className="text-5xl font-black">£9.12</p>
                 <p className="text-xs text-indigo-400 flex items-center gap-1 mt-2 font-bold uppercase tracking-wider">
                    LTV Proj: £109.44
                 </p>
              </div>
           </div>
        </div>

        <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl relative overflow-hidden group">
           <div className="absolute top-[-5%] right-[-5%] w-32 h-32 bg-rose-500/10 blur-3xl rounded-full group-hover:bg-rose-500/20 transition-all" />
           <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-2 text-zinc-500 text-sm font-bold uppercase tracking-widest">
                 <Heart className="w-4 h-4" />
                 Yield to Charity
              </div>
              <div>
                 <p className="text-5xl font-black">£1,420</p>
                 <p className="text-xs text-rose-400 flex items-center gap-1 mt-2 font-bold uppercase tracking-wider">
                    Across 12 Partners
                 </p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Prize Pool Growth Section */}
        <section className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl space-y-8">
          <div className="flex items-center justify-between">
             <h2 className="text-xl font-bold">Prize Pool History</h2>
             <BarChart3 className="w-5 h-5 text-zinc-500" />
          </div>

          <div className="h-64 flex items-end justify-between gap-6 px-4">
             {drawStats.length > 0 ? drawStats.map((d, i) => (
                <div key={i} className="flex-1 group relative">
                    <div 
                      style={{ height: `${Math.max(20, (d.prize / 1000) * 100)}%` }} 
                      className="bg-emerald-500/20 group-hover:bg-emerald-500 rounded-t-lg transition-all duration-500 border-x border-t border-emerald-500/30"
                    />
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-[10px] font-black px-2 py-1.5 rounded-lg shadow-xl z-20 whitespace-nowrap">
                        £{d.prize.toFixed(0)}
                    </div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-zinc-600 font-bold uppercase">
                        {d.label}
                    </div>
                </div>
             )) : (
                <p className="w-full text-center text-zinc-700 italic">Not enough historical data yet</p>
             )}
          </div>
        </section>

        {/* Charity Distribution Section */}
        <section className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl space-y-8">
          <div className="flex items-center justify-between">
             <h2 className="text-xl font-bold">Charity Popularity</h2>
             <PieChartIcon className="w-5 h-5 text-zinc-500" />
          </div>

          <div className="space-y-6">
             {charityStats.slice(0, 5).map((c, i) => (
                <div key={i} className="space-y-2">
                   <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-zinc-400">{c.name}</span>
                      <span className="text-xs font-black text-white">{c.count} users</span>
                   </div>
                   <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                           "h-full rounded-full transition-all duration-1000 delay-300",
                           i === 0 ? "bg-emerald-500" : "bg-zinc-700"
                        )}
                        style={{ width: `${(c.count / (totalUsers || 1)) * 100}%` }} 
                      />
                   </div>
                </div>
             ))}
          </div>
        </section>
      </div>
    </div>
  )
}
