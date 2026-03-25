import { createAdminClient } from '@/lib/supabase/admin'
import { 
  Users, 
  Coins, 
  Heart, 
  AlertCircle,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default async function AdminOverviewPage() {
  const supabase = createAdminClient()

  // Fetch real-time aggregate stats
  const [
    { count: subscriberCount },
    { data: winners },
    { data: charities },
    { count: pendingWinners }
  ] = await Promise.all([
    supabase.from('users').select('id', { count: 'exact' }).eq('subscription_status', 'active'),
    supabase.from('winners').select('id, draw_entries(prize_amount)'),
    supabase.from('charities').select('id', { count: 'exact' }),
    supabase.from('winners').select('id', { count: 'exact' }).eq('verification_status', 'pending')
  ])

  // Simple calculation for prize pool (last month's published)
  const { data: latestDraw } = await supabase
    .from('draws')
    .select('prize_pool')
    .eq('status', 'published')
    .order('year', { ascending: false })
    .order('month', { ascending: false })
    .limit(1)
    .single()

  const stats = [
    {
      title: 'Active Subscribers',
      value: subscriberCount || 0,
      label: 'Growth +8% this month',
      icon: Users,
      color: 'blue',
      href: '/admin/users'
    },
    {
      title: 'Total Prize Pool',
      value: latestDraw ? `£${latestDraw.prize_pool.toFixed(2)}` : '£0.00',
      label: 'Current month simulation',
      icon: Coins,
      color: 'emerald',
      href: '/admin/draws'
    },
    {
      title: 'Charity Partners',
      value: charities?.length || 0,
      label: 'Supporting 12 causes',
      icon: Heart,
      color: 'rose',
      href: '/admin/charities'
    },
    {
      title: 'Pending Verifications',
      value: pendingWinners || 0,
      label: 'Action required',
      icon: AlertCircle,
      color: 'amber',
      href: '/admin/winners',
      alert: (pendingWinners || 0) > 0
    }
  ]

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-black tracking-tight mb-2">Platform Overview</h1>
        <p className="text-zinc-500">Live metrics and management dashboard.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link 
            key={stat.title} 
            href={stat.href}
            className="p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl hover:border-emerald-500/50 transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                "p-3 rounded-xl bg-white/5 group-hover:scale-110 transition-transform",
                `text-${stat.color}-400`
              )}>
                <stat.icon className="w-6 h-6" />
              </div>
              {stat.alert && (
                <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-ping" />
              )}
            </div>
            
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-zinc-500">{stat.title}</h3>
              <p className="text-4xl font-black">{stat.value}</p>
              <p className={cn(
                "text-xs flex items-center gap-1 mt-2",
                stat.alert ? "text-amber-500 font-bold" : "text-zinc-500"
              )}>
                {stat.label}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold">Recent Draw Performance</h2>
            <Link href="/admin/analytics" className="text-sm text-emerald-500 hover:underline flex items-center gap-1">
              View Analytics <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-4 px-4">
             {/* Simple CSS Chart placeholder */}
             {[40, 70, 45, 90, 65, 85, 95].map((h, i) => (
                <div key={i} className="flex-1 group relative">
                    <div 
                      style={{ height: `${h}%` }} 
                      className="bg-emerald-500/20 group-hover:bg-emerald-500 rounded-t-lg transition-all duration-500"
                    />
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-[10px] font-bold px-2 py-1 rounded">
                        {h}%
                    </div>
                </div>
             ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] text-zinc-600 font-bold uppercase tracking-widest px-4">
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
          </div>
        </div>

        <div className="p-8 bg-gradient-to-br from-indigo-500/10 to-transparent border border-white/5 rounded-3xl relative overflow-hidden group">
          <TrendingUp className="absolute top-[-10%] right-[-10%] w-48 h-48 text-indigo-500/5 rotate-12 transition-transform group-hover:scale-110" />
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-4">Subscriber Retention</h2>
            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">Platform-wide retention rate is holding steady at **94.2%** this month. Most turnover is occurring at the 3-month mark.</p>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Churn Rate</span>
                  <span className="font-bold">5.8%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[5.8%] h-full bg-red-500" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Upgrade Rate</span>
                  <span className="font-bold">12.1%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[12.1%] h-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
