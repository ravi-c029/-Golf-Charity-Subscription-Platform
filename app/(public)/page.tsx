import { createAdminClient } from '@/lib/supabase/admin'
import HeroSection from '@/components/public/HeroSection'
import HowItWorks from '@/components/public/HowItWorks'
import FeaturedCharity from '@/components/public/FeaturedCharity'
import PrizePoolExplainer from '@/components/public/PrizePoolExplainer'
import CharityDirectory from '@/components/public/CharityDirectory'
import FinalCTA from '@/components/public/FinalCTA'

export default async function Homepage() {
  const supabase = createAdminClient()

  // Fetch critical data for server components
  const [
    { data: featuredCharity },
    { data: allCharities },
    { count: subscriberCount }
  ] = await Promise.all([
    supabase.from('charities').select('*').eq('is_featured', true).single(),
    supabase.from('charities').select('*').limit(6),
    supabase.from('users').select('id', { count: 'exact' }).eq('subscription_status', 'active')
  ])

  // Get current jackpot from latest draw
  const { data: latestDraw } = await supabase
    .from('draws')
    .select('jackpot_amount')
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  const activeSubscribers = subscriberCount || 0
  const estimatedPool = activeSubscribers * 10 // £10 avg contribution
  const currentJackpot = latestDraw?.jackpot_amount || 5000 // default mock if none

  return (
    <div className="overflow-hidden">
      <HeroSection />
      
      <section id="how-it-works" className="py-32 bg-black relative">
         <HowItWorks />
      </section>

      <section id="featured" className="py-32 bg-[#050505]">
         <FeaturedCharity charity={featuredCharity} />
      </section>

      <section id="prizes" className="py-44 bg-black">
         <PrizePoolExplainer pool={estimatedPool} jackpot={currentJackpot} />
      </section>

      <section id="charities" className="py-32 bg-[#050505]">
          <CharityDirectory initialCharities={allCharities || []} />
      </section>

      <FinalCTA />
    </div>
  )
}
