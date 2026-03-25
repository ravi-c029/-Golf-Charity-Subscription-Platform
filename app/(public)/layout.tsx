import Link from 'next/link'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 selection:text-purple-200">
      {/* Public Header */}
      <header className="fixed top-0 left-0 right-0 z-[100] bg-black/50 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center font-black text-white group-hover:rotate-6 transition-transform shadow-lg shadow-purple-600/20">G</div>
            <span className="text-xl font-black tracking-tighter uppercase italic">GolfCharity</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-zinc-400">
            <Link href="/#how-it-works" className="hover:text-white transition-colors">How it works</Link>
            <Link href="/#charities" className="hover:text-white transition-colors">Charities</Link>
            <Link href="/#prizes" className="hover:text-white transition-colors">Prizes</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="px-6 py-2.5 text-xs font-black uppercase tracking-widest hover:text-purple-400 transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/signup" 
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-black uppercase tracking-widest rounded-full transition-all shadow-lg shadow-purple-600/20"
            >
              Join the Club
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      {/* Footer (Section 7) */}
      <footer className="bg-[#050505] border-t border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
             <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-black text-white">G</div>
                <span className="text-lg font-black tracking-widest uppercase italic">GolfCharity</span>
             </Link>
             <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                Playing for a purpose. We connect your passion for golf with world-changing charities.
             </p>
          </div>

          <div className="space-y-6">
             <h4 className="text-xs font-black uppercase tracking-widest text-white">Platform</h4>
             <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                <li><Link href="/#how-it-works" className="hover:text-purple-400 transition-colors">How it works</Link></li>
                <li><Link href="/#prizes" className="hover:text-purple-400 transition-colors">Prize Pool</Link></li>
                <li><Link href="/charities" className="hover:text-purple-400 transition-colors">All Charities</Link></li>
             </ul>
          </div>

          <div className="space-y-6">
             <h4 className="text-xs font-black uppercase tracking-widest text-white">Support</h4>
             <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                <li><Link href="/faq" className="hover:text-purple-400 transition-colors">Help Center</Link></li>
                <li><Link href="/terms" className="hover:text-purple-400 transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-purple-400 transition-colors">Privacy Policy</Link></li>
             </ul>
          </div>

          <div className="space-y-6 bg-white/5 p-8 rounded-3xl border border-white/5">
             <h4 className="text-xs font-black uppercase tracking-widest text-white">Our Partners</h4>
             <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest leading-loose">
                A Digital Heroes Project. Built for impact, designed for the game.
             </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">© 2024 GolfCharity Subscription Platform. All Rights Reserved.</p>
           <div className="flex gap-6">
              {/* Social placeholders */}
              <div className="w-5 h-5 bg-white/5 rounded-full" />
              <div className="w-5 h-5 bg-white/5 rounded-full" />
              <div className="w-5 h-5 bg-white/5 rounded-full" />
           </div>
        </div>
      </footer>
    </div>
  )
}
