'use client'

import { useState } from 'react'
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Star, 
  Trash2, 
  Edit2, 
  ExternalLink,
  Loader2,
  Check,
  Heart
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

interface Charity {
  id: string
  name: string
  description: string | null
  image_url: string | null
  website: string | null
  is_featured: boolean
  subscriber_count: number
}

export default function CharityManager({ initialCharities }: { initialCharities: Charity[] }) {
  const [charities, setCharities] = useState(initialCharities)
  const [isAdding, setIsAdding] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const toggleFeatured = async (id: string, current: boolean) => {
    try {
      // If we are featuring one, we should unfeature others (optional design choice)
      const res = await fetch(`/api/admin/charities/${id}/feature`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_featured: !current })
      })

      if (!res.ok) throw new Error('Update failed')
      
      toast.success('Charity status updated')
      router.refresh()
    } catch (err) {
      toast.error('Could not update status.')
    }
  }

  const deleteCharity = async (id: string) => {
    const charity = charities.find(c => c.id === id)
    if (charity && charity.subscriber_count > 0) {
      if (!confirm(`Warning: This charity has ${charity.subscriber_count} active supporters. Deleting it will leave them without a selected charity. Proceed?`)) return
    } else {
      if (!confirm('Are you sure you want to delete this charity?')) return
    }

    try {
      const res = await fetch(`/api/admin/charities/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      
      toast.success('Charity deleted')
      router.refresh()
    } catch (err) {
      toast.error('Deletion failed.')
    }
  }

  return (
    <div className="flex flex-col">
       <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
        <div className="space-y-1">
          <h3 className="text-sm font-bold">Total Charities: {charities.length}</h3>
          <p className="text-xs text-zinc-500">Supporting various global causes</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all transform hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          Add Charity
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Charity</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Supporters</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Impact Score</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-center">Featured</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {charities.map((charity) => (
              <tr key={charity.id} className="group hover:bg-white/[0.01] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center overflow-hidden">
                      {charity.image_url ? (
                        <img src={charity.image_url} alt={charity.name} className="w-full h-full object-cover" />
                      ) : (
                        <Heart className="w-6 h-6 text-zinc-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-white leading-tight">{charity.name}</p>
                      <p className="text-xs text-zinc-500 line-clamp-1 max-w-[200px]">{charity.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black">{charity.subscriber_count}</span>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Users</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${Math.min(charity.subscriber_count * 5, 100)}%` }} />
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <button 
                    onClick={() => toggleFeatured(charity.id, charity.is_featured)}
                    className={cn(
                      "p-2 rounded-lg transition-all",
                      charity.is_featured ? "bg-amber-500/10 text-amber-500" : "text-zinc-700 hover:text-zinc-500"
                    )}
                  >
                    <Star className={cn("w-5 h-5", charity.is_featured && "fill-current")} />
                  </button>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg text-zinc-500 hover:text-white transition-all">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteCharity(charity.id)}
                      className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-500 hover:text-red-500 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
