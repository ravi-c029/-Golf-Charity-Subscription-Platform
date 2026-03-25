import { createClient } from '@/lib/supabase/server'
import { getAuthenticatedUser } from '@/lib/auth'
import { 
  CreditCard, 
  Trophy, 
  Calendar, 
  Heart,
  ArrowRight,
  TrendingUp
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default async function DashboardPage() {
  const user = await getAuthenticatedUser()
  const supabase = createClient()

  // Fetch all needed overview data in parallel
  const [
    { data: profile },
    { data: scores },
    { data: lastDraw },
    { data: winnerCount }
  ] = await Promise.all([
    supabase.from('users').select('*, charities(*)').eq('id', user.id).single(),
    supabase.from('scores').select('id, scored_at').eq('user_id', user.id),
    supabase.from('draws').select('*').eq('status', 'published').order('year', { ascending: false }).order('month', { ascending: false }).limit(1).single(),
    supabase.from('winners').select('id', { count: 'exact' }).eq('user_id', user.id)
  ])

  const scoreCount = scores?.length || 0
  const hasFiveScores = scoreCount >= 5
  
  // Calculate days until end of month
  const now = new Date()
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  const daysRemaining = Math.ceil((endOfMonth.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  const stats = [
    {
      title: 'Subscription',
      value: profile?.subscription_plan === 'yearly' ? 'Yearly Plan' : 'Monthly Plan',
      label: profile?.subscription_status === 'active' ? 'Active' : 'Inactive',
      icon: CreditCard,
      color: 'emerald',
      href: '/dashboard/settings',
      badge: profile?.subscription_status === 'active' ? 'Active' : 'Alert'
    },
    {
      title: 'My Scores',
      value: `${scoreCount}/5 Entries`,
      label: scores?.[0] ? `Last: ${new Date(scores[0].scored_at).toLocaleDateString()}` : 'No entries yet',
      icon: Trophy,
      color: 'blue',
      href: '/dashboard/scores',
      badge: hasFiveScores ? 'Qualified' : 'Incomplete'
    },
    {
      title: 'Next Draw',
      value: `${daysRemaining} Days`,
      label: hasFiveScores ? "You're all set!" : "Need 5 scores to enter",
      icon: Calendar,
      color: 'purple',
      href: '/dashboard/draws',
      badge: hasFiveScores ? 'Entered' : 'Action Required'
    },
    {
      title: 'Charity Impact',
      value: `${profile?.charity_contribution_pct || 10}%`,
      label: profile?.charities?.name || 'No charity selected',
      icon: Heart,
      color: 'rose',
      href: '/dashboard/settings',
      badge: 'Giver'
    }
  ]

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, {profile?.full_name?.split(' ')[0] || 'Golfer'}!</h1>
        <p className="text-zinc-400">Here&apos;s what&apos;s happening with your subscription and draws.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link 
            key={stat.title} 
            href={stat.href}
            className="group relative p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl hover:border-emerald-500/50 transition-all duration-300 overflow-hidden"
          >
            <div className={cn(
              "absolute top-0 right-0 w-24 h-24 blur-3xl opacity-10 group-hover:opacity-20 transition-opacity",
              `bg-${stat.color}-500`
            )} />
            
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                "p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors",
                `text-${stat.color}-400`
              )}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={cn(
                "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                stat.badge === 'Active' || stat.badge === 'Qualified' || stat.badge === 'Entered' 
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-amber-500/10 text-amber-500"
              )}>
                {stat.badge}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-medium text-zinc-400">{stat.title}</h3>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-zinc-500 flex items-center gap-1">
                {stat.label}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions / Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-8 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent border border-white/5 rounded-3xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-2">The Monthly Draw</h2>
              <p className="text-zinc-400 mb-6 max-w-md">Your top 5 scores from this month will be used for the prize draw. Make sure you have at least 5 entries to qualify for the jackpot!</p>
              <Link 
                href="/dashboard/scores"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 active:scale-95"
              >
                Go to My Scores
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <TrendingUp className="absolute bottom-[-20%] right-[-5%] w-64 h-64 text-emerald-500/5 rotate-12" />
          </div>
        </div>

        {/* Small Sidebar Card */}
        <div className="space-y-6">
          <div className="p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl">
            <h3 className="text-lg font-bold mb-4">Your Impact</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <p className="font-medium">{profile?.charities?.name || 'Select a charity'}</p>
                <p className="text-xs text-zinc-500">{profile?.charity_contribution_pct || 10}% of fees donated</p>
              </div>
            </div>
            <Link 
              href="/dashboard/settings"
              className="text-sm text-emerald-500 hover:text-emerald-400 font-medium flex items-center gap-1"
            >
              Update preferences <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
