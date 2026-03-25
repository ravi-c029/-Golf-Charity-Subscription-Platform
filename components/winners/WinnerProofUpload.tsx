'use client'

import { useState } from 'react'
import { Upload, Loader2, CheckCircle2 } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function WinnerProofUpload({ winnerId }: { winnerId: string }) {
  const [isUploading, setIsUploading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const router = useRouter()

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append('proof_image', file)

    try {
      const res = await fetch(`/api/winners/${winnerId}`, {
        method: 'PATCH',
        body: formData
      })

      if (!res.ok) throw new Error('Upload failed')
      
      setIsSuccess(true)
      toast.success('Proof uploaded successfully!')
      router.refresh()
    } catch (err) {
      toast.error('Could not upload proof. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-emerald-500">
        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-medium">Claim submitted!</p>
      </div>
    )
  }

  return (
    <div className="relative group">
      <input 
        type="file" 
        accept="image/*"
        onChange={handleUpload}
        disabled={isUploading}
        className="absolute inset-0 opacity-0 cursor-pointer z-10 disabled:cursor-not-allowed"
      />
      <div className="p-4 bg-white/5 border border-dashed border-white/20 rounded-xl group-hover:border-emerald-500/50 group-hover:bg-emerald-500/5 transition-all text-center">
        {isUploading ? (
          <div className="flex flex-col items-center gap-2 py-2">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
            <p className="text-xs text-zinc-400">Uploading verification...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="p-2 bg-white/5 rounded-lg">
              <Upload className="w-5 h-5 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
            </div>
            <p className="text-sm font-bold">Upload Proof</p>
            <p className="text-[10px] text-zinc-500">ID or scorecard photo (max 5MB)</p>
          </div>
        )}
      </div>
    </div>
  )
}
