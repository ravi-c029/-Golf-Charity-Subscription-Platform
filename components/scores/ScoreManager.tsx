'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Check, 
  X, 
  AlertCircle, 
  Calendar,
  Trophy,
  Loader2
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface Score {
  id: string
  score: number
  scored_at: string
}

export default function ScoreManager() {
  const [scores, setScores] = useState<Score[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // Form states
  const [newScore, setNewScore] = useState<string>('')
  const [newDate, setNewDate] = useState<string>(new Date().toISOString().split('T')[0])
  
  const [editScore, setEditScore] = useState<string>('')
  const [editDate, setEditDate] = useState<string>('')

  useEffect(() => {
    fetchScores()
  }, [])

  const fetchScores = async () => {
    try {
      const res = await fetch('/api/scores')
      if (!res.ok) throw new Error('Failed to fetch scores')
      const data = await res.json()
      setScores(data)
    } catch {
      toast.error('Could not load your scores')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRetry = () => {
    setIsLoading(true)
    fetchScores()
  }

  const validateScore = (val: string) => {
    const s = parseInt(val)
    if (isNaN(s) || s < 1 || s > 45) return 'Score must be between 1 and 45'
    return null
  }

  const validateDate = (val: string) => {
    const d = new Date(val)
    if (isNaN(d.getTime()) || d > new Date()) return 'Date cannot be in the future'
    return null
  }

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const scoreErr = validateScore(newScore)
    const dateErr = validateDate(newDate)
    if (scoreErr || dateErr) {
      toast.error(scoreErr || dateErr)
      return
    }

    const tempId = Math.random().toString()
    const optimisticScore = { id: tempId, score: parseInt(newScore), scored_at: newDate }
    
    // Warning if replacing oldest
    const willReplace = scores.length >= 5

    const prevScores = [...scores]
    const nextScores = [optimisticScore, ...scores].slice(0, 5)
    
    setScores(nextScores)
    setNewScore('')
    setIsAdding(false)

    try {
      const res = await fetch('/api/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: parseInt(newScore), scored_at: newDate })
      })
      if (!res.ok) throw new Error()
      const updatedList = await res.json()
      setScores(updatedList)
      toast.success(willReplace ? 'Score added (oldest replaced)' : 'Score added!')
    } catch {
      setScores(prevScores)
      toast.error('Failed to add score')
    }
  }

  const handleUpdate = async (id: string) => {
    const scoreErr = validateScore(editScore)
    const dateErr = validateDate(editDate)
    if (scoreErr || dateErr) {
      toast.error(scoreErr || dateErr)
      return
    }

    const prevScores = [...scores]
    const nextScores = scores.map(s => 
      s.id === id ? { ...s, score: parseInt(editScore), scored_at: editDate } : s
    )

    setScores(nextScores)
    setEditingId(null)

    try {
      const res = await fetch(`/api/scores/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: parseInt(editScore), scored_at: editDate })
      })
      if (!res.ok) throw new Error()
      const updated = await res.json()
      setScores(scores.map(s => s.id === id ? updated : s))
      toast.success('Score updated')
    } catch {
      setScores(prevScores)
      toast.error('Failed to update score')
    }
  }

  const handleDelete = async (id: string) => {
    const prevScores = [...scores]
    const nextScores = scores.filter(s => s.id !== id)
    
    setScores(nextScores)
    setDeletingId(null)

    try {
      const res = await fetch(`/api/scores/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      toast.success('Score deleted')
    } catch {
      setScores(prevScores)
      toast.error('Failed to delete score')
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-10 w-48 bg-white/5 rounded-lg" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-20 bg-white/5 rounded-xl" />
        ))}
      </div>
    )
  }

  if (!isLoading && scores.length === 0 && !isAdding) {
    // We already have empty slots logic below, but a "No scores" header is good
  }

  return (
    <div className="space-y-8 bg-[#111] p-6 rounded-2xl border border-white/5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-emerald-500" />
            Your Scores
          </h2>
          <p className="text-gray-500 text-sm mt-1">Your latest 5 scores are used for draw entries</p>
        </div>
        {!isAdding && scores.length < 5 && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Score
          </button>
        )}
      </div>

      {/* Add Score Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.form 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAdd}
            className="bg-white/5 p-6 rounded-xl border border-emerald-500/20 space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Stableford Score</label>
                <input 
                  type="number" 
                  value={newScore}
                  onChange={(e) => setNewScore(e.target.value)}
                  placeholder="1-45"
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Scored At</label>
                <input 
                  type="date" 
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  required
                />
              </div>
            </div>
            {scores.length === 5 && (
              <div className="flex items-center gap-2 text-amber-500 text-sm bg-amber-500/10 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4" />
                Adding a new score will replace your oldest one.
              </div>
            )}
            <div className="flex gap-3 justify-end">
              <button 
                type="button" 
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 text-gray-400 hover:text-white font-medium"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="bg-emerald-500 text-black px-6 py-2 rounded-lg font-bold hover:bg-emerald-400 shadow-lg shadow-emerald-500/10"
              >
                Add Score
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {scores.map((score, index) => (
            <motion.div
              key={score.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative"
            >
              {editingId === score.id ? (
                <div className="bg-white/5 p-4 rounded-xl border border-emerald-500/40 grid grid-cols-2 gap-4 items-end">
                  <div>
                    <input 
                      type="number" 
                      value={editScore}
                      onChange={(e) => setEditScore(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="date" 
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                      className="flex-grow bg-black border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                    <button 
                      onClick={() => handleUpdate(score.id)}
                      className="p-2 bg-emerald-500 text-black rounded-lg hover:bg-emerald-400"
                    >
                      <Check className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setEditingId(null)}
                      className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white/5 group p-4 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/[0.07] transition-all flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <div className="text-4xl font-black text-white tabular-nums">
                        {score.score}
                      </div>
                      {index === 0 && (
                        <div className="absolute -top-2 -right-6 bg-emerald-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-tighter">
                          Newest
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(score.scored_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-[10px] text-gray-600 font-medium uppercase tracking-widest mt-0.5">Stableford Points</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {deletingId === score.id ? (
                      <div className="flex items-center gap-2 bg-red-500/10 p-1 rounded-lg border border-red-500/20">
                        <span className="text-[10px] text-red-400 font-bold px-2">CONFIRM?</span>
                        <button 
                          onClick={() => handleDelete(score.id)}
                          className="p-1.5 bg-red-500 text-white rounded-md hover:bg-red-400"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeletingId(null)}
                          className="p-1.5 text-gray-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <button 
                          onClick={() => {
                            setEditingId(score.id)
                            setEditScore(score.score.toString())
                            setEditDate(score.scored_at)
                          }}
                          className="p-2.5 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeletingId(score.id)}
                          className="p-2.5 text-gray-500 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Empty slots */}
        {Array.from({ length: 5 - scores.length }).map((_, i) => (
          <div 
            key={`empty-${i}`}
            className="border-2 border-dashed border-white/5 p-4 rounded-xl flex items-center justify-center gap-3 text-gray-600 hover:text-gray-400 hover:border-white/10 transition-all cursor-pointer group"
            onClick={() => setIsAdding(true)}
          >
            <div className="bg-white/5 p-2 rounded-lg group-hover:bg-white/10 transition-colors">
              <Plus className="w-5 h-5" />
            </div>
            <span className="font-medium">Add a score</span>
          </div>
        ))}
      </div>
    </div>
  )
}
