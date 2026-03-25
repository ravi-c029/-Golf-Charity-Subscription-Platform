'use client'

import { useState } from 'react'
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Shield, 
  User as UserIcon,
  Mail,
  Calendar,
  CreditCard
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

interface User {
  id: string
  email: string
  full_name: string | null
  role: 'user' | 'admin' | 'subscriber'
  subscription_status: 'active' | 'cancelled' | 'none' | 'inactive' | 'lapsed'
  subscription_plan: 'monthly' | 'yearly' | 'none' | null
  created_at: string
  charities: { name: string } | null
  scores: { id: string }[]
}

export default function AdminUserTable({ initialUsers }: { initialUsers: User[] }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'admin'>('all')

  const filteredUsers = initialUsers.filter(user => {
    const matchesSearch = (user.full_name?.toLowerCase() || '').includes(search.toLowerCase()) || 
                          user.email.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || 
                          (filter === 'active' && user.subscription_status === 'active') ||
                          (filter === 'admin' && user.role === 'admin')
    return matchesSearch && matchesFilter
  })

  return (
    <div className="flex flex-col">
      {/* Controls */}
      <div className="p-6 border-b border-white/5 flex flex-col md:flex-row gap-4 justify-between bg-white/[0.02]">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500/50 transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setFilter('all')}
            className={cn(
              "px-4 py-2.5 rounded-xl text-xs font-bold transition-all",
              filter === 'all' ? "bg-white text-black" : "text-zinc-500 hover:text-white"
            )}
          >
            All Users
          </button>
          <button 
            onClick={() => setFilter('active')}
            className={cn(
              "px-4 py-2.5 rounded-xl text-xs font-bold transition-all",
              filter === 'active' ? "bg-emerald-500 text-black" : "text-zinc-500 hover:text-white"
            )}
          >
            Active Subscribers
          </button>
          <button 
            onClick={() => setFilter('admin')}
            className={cn(
              "px-4 py-2.5 rounded-xl text-xs font-bold transition-all",
              filter === 'admin' ? "bg-indigo-500 text-white" : "text-zinc-500 hover:text-white"
            )}
          >
            Admins
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">User</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Subscription</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Charity</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-center">Scores</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Joined</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="group hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm",
                        user.role === 'admin' ? "bg-indigo-500/20 text-indigo-400" : "bg-emerald-500/20 text-emerald-400"
                    )}>
                      {user.full_name?.[0] || '?'}
                    </div>
                    <div>
                      <p className="font-bold text-white flex items-center gap-1.5 leading-tight">
                        {user.full_name || 'Anonymous'}
                        {user.role === 'admin' && <Shield className="w-3 h-3 text-indigo-400" />}
                      </p>
                      <p className="text-xs text-zinc-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        user.subscription_status === 'active' ? "bg-emerald-500" : "bg-zinc-600"
                      )} />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        {user.subscription_status}
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-500 uppercase font-black">{user.subscription_plan}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-zinc-400">
                    {user.charities?.name || '-'}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={cn(
                    "inline-block px-2 py-1 rounded text-xs font-bold",
                    user.scores.length >= 5 ? "bg-emerald-500/10 text-emerald-500" : "bg-white/5 text-zinc-500"
                  )}>
                    {user.scores.length}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-zinc-500">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-white/5 rounded-lg text-zinc-500 hover:text-white transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
