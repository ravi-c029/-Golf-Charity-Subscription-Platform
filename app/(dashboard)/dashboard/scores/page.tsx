import ScoreManager from '@/components/scores/ScoreManager'
import { getAuthenticatedUser } from '@/lib/auth'

export default async function ScoresPage() {
  await getAuthenticatedUser() // Ensure authenticated

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight mb-2">My Scores</h1>
        <p className="text-zinc-400">Manage your latest 5 scores for the monthly draw.</p>
      </header>

      <div className="max-w-4xl">
        <ScoreManager />
      </div>
    </div>
  )
}
