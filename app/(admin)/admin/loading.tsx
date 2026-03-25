export default function AdminLoading() {
  return (
    <div className="space-y-10 animate-pulse">
      <header className="space-y-2">
        <div className="h-10 w-64 bg-white/5 rounded-lg" />
        <div className="h-4 w-48 bg-white/5 rounded-md" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div 
            key={i}
            className="p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl h-44"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-white/5 w-12 h-12" />
              <div className="w-2 h-2 rounded-full bg-white/5" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-24 bg-white/5 rounded" />
              <div className="h-10 w-20 bg-white/5 rounded" />
              <div className="h-3 w-32 bg-white/5 rounded" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="h-80 bg-[#0a0a0a] border border-white/5 rounded-3xl" />
        </div>
        <div>
          <div className="h-80 bg-white/5 border border-white/5 rounded-3xl" />
        </div>
      </div>
    </div>
  )
}
