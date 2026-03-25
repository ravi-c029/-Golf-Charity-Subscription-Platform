'use client'

import { useState } from 'react'
import { 
  Play, 
  Send, 
  Loader2, 
  CheckCircle2, 
  Settings2,
  AlertTriangle
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

export default function DrawController() {
  const [algo, setAlgo] = useState<'random' | 'weighted_least' | 'weighted_most'>('random')
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [year, setYear] = useState(new Date().getFullYear())
  const [isSimulating, setIsSimulating] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const [simulationResult, setSimulationResult] = useState<any>(null)
  
  const router = useRouter()

  const runSimulation = async () => {
    setIsSimulating(true)
    setSimulationResult(null)
    try {
      const res = await fetch('/api/draws/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ month, year, algorithmType: algo })
      })

      if (!res.ok) throw new Error('Simulation failed')
      
      const data = await res.json()
      setSimulationResult(data)
      toast.success('Simulation complete!')
    } catch (err) {
      toast.error('Could not run simulation.')
    } finally {
      setIsSimulating(false)
    }
  }

  const publishDraw = async () => {
    if (!simulationResult?.draw?.id) return
    if (!confirm('Are you sure? This will finalize the draw and notify winners.')) return

    setIsPublishing(true)
    try {
      const res = await fetch('/api/draws/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ drawId: simulationResult.draw.id })
      })

      if (!res.ok) throw new Error('Publication failed')
      
      toast.success('Draw published successfully!')
      setSimulationResult(null)
      router.refresh()
    } catch (err) {
      toast.error('Publication failed.')
    } finally {
      setIsPublishing(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-end">
        <div className="space-y-2 flex-1">
          <label className="text-sm font-medium text-zinc-400">Algorithm Strategy</label>
          <div className="flex p-1 bg-white/5 rounded-xl border border-white/5 gap-1">
            {(['random', 'weighted_least', 'weighted_most'] as const).map((a) => (
              <button
                key={a}
                onClick={() => setAlgo(a)}
                className={cn(
                  "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                  algo === a ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {a.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
           <button
            onClick={runSimulation}
            disabled={isSimulating || isPublishing}
            className="h-10 px-6 bg-white text-black rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-200 transition-all disabled:opacity-50"
          >
            {isSimulating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Run Simulation
          </button>
        </div>
      </div>

      {simulationResult && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="p-8 bg-emerald-500/[0.03] border border-emerald-500/20 rounded-3xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-black">Simulation Results</h3>
                  <p className="text-sm text-zinc-500">Preview for {new Date(year, month - 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</p>
                </div>

                <div className="flex gap-2">
                  {simulationResult.draw.drawn_numbers.map((n: number, i: number) => (
                    <div key={i} className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-xl font-black text-black">
                      {n}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Total Winners</p>
                    <p className="text-2xl font-black">{simulationResult.summary.totalWinners}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Prize Pool</p>
                    <p className="text-2xl font-black text-emerald-500">£{simulationResult.prizePool.total.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Jackpot Carry</p>
                    <p className="text-2xl font-black">£{simulationResult.prizePool.rolloverAmount.toFixed(2)}</p>
                  </div>
                   <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Charity Total</p>
                    <p className="text-2xl font-black">£{simulationResult.prizePool.charityTotal.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-auto p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex flex-col gap-4">
                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  <p className="text-xs text-amber-500 font-medium leading-relaxed">
                    Ready to finalize this month's draw? Once published, winners will be officially notified and records will be locked.
                  </p>
                </div>
                <button
                  onClick={publishDraw}
                  disabled={isPublishing}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black font-black uppercase text-xs tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  {isPublishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Confirm & Publish
                </button>
              </div>
            </div>
            
            {/* Tier Stats */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-emerald-500/10 pt-8">
               <div className="flex items-center gap-4 px-4 py-2 bg-white/5 rounded-xl">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-xs font-bold flex-1">5 Matches</span>
                  <span className="text-lg font-black">{simulationResult.summary.fiveMatchCount}</span>
               </div>
               <div className="flex items-center gap-4 px-4 py-2 bg-white/5 rounded-xl">
                  <span className="w-2 h-2 rounded-full bg-zinc-300" />
                  <span className="text-xs font-bold flex-1">4 Matches</span>
                  <span className="text-lg font-black">{simulationResult.summary.fourMatchCount}</span>
               </div>
               <div className="flex items-center gap-4 px-4 py-2 bg-white/5 rounded-xl">
                  <span className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="text-xs font-bold flex-1">3 Matches</span>
                  <span className="text-lg font-black">{simulationResult.summary.threeMatchCount}</span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
