'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const tabs = [
  { name: 'Overview', href: '/admin' },
  { name: 'Users', href: '/admin/users' },
  { name: 'Draws', href: '/admin/draws' },
  { name: 'Charities', href: '/admin/charities' },
  { name: 'Winners', href: '/admin/winners' },
  { name: 'Analytics', href: '/admin/analytics' },
]

export default function AdminTabNav() {
  const pathname = usePathname()

  return (
    <nav className="hidden md:flex items-center gap-1">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-lg transition-all relative",
              isActive ? "text-emerald-500" : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            {tab.name}
            {isActive && (
              <motion.div 
                layoutId="admin-active-tab"
                className="absolute inset-x-0 -bottom-3 h-0.5 bg-emerald-500"
              />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
