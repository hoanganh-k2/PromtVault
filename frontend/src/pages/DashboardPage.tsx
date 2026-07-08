import { BookOpen, Plus, Star, Tags } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PromptCard } from '../components/PromptCard'
import { getApiError, promptsApi, tagsApi } from '../lib/api'
import type { PromptSummary, Tag } from '../types'

export function DashboardPage() {
  const [prompts, setPrompts] = useState<PromptSummary[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([promptsApi.list(), tagsApi.list()])
      .then(([nextPrompts, nextTags]) => {
        setPrompts(nextPrompts)
        setTags(nextTags)
      })
      .catch((err) => setError(getApiError(err)))
  }, [])

  const favoriteCount = useMemo(() => prompts.filter((prompt) => prompt.isFavorite).length, [prompts])
  const recent = prompts.slice(0, 4)

  const copyPrompt = async (id: string) => {
    const prompt = await promptsApi.get(id)
    await navigator.clipboard.writeText(prompt.content)
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950">Dashboard</h1>
          <p className="text-sm text-slate-500">Your prompt library at a glance.</p>
        </div>
        <Link to="/prompts/new" className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
          <Plus size={17} />
          New prompt
        </Link>
      </div>
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <div className="grid gap-4 md:grid-cols-3">
        <Stat icon={BookOpen} label="Prompts" value={prompts.length} />
        <Stat icon={Star} label="Favorites" value={favoriteCount} />
        <Stat icon={Tags} label="Tags" value={tags.length} />
      </div>
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-950">Recent prompts</h2>
          <Link to="/prompts" className="text-sm font-medium text-slate-600 hover:text-slate-950">View all</Link>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {recent.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} onCopy={copyPrompt} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Stat({ icon: Icon, label, value }: { icon: typeof BookOpen; label: string; value: number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-slate-700">
        <Icon size={20} />
      </div>
      <p className="text-2xl font-semibold text-slate-950">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  )
}
