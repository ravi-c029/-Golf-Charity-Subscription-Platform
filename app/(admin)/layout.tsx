import { getAdminUser } from '@/lib/auth'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import AdminTabNav from '@/components/admin/AdminTabNav'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Security Gate: Ensure only admins can access this route group
  try {
    await getAdminUser()
  } catch {
    redirect('/dashboard') // Redirect regular users to their dashboard
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Admin Header */}
      <header className="border-b border-white/5 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-black group-hover:rotate-12 transition-transform">G</div>
              <span className="text-lg font-bold">Admin Console</span>
            </Link>
            <div className="h-6 w-px bg-white/10 hidden md:block" />
            <AdminTabNav />
          </div>
          
          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard"
              className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-white transition-colors"
            >
              Exit to Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Admin Main Content */}
      <main className="max-w-7xl mx-auto p-6 md:p-8">
        {children}
      </main>
    </div>
  )
}
