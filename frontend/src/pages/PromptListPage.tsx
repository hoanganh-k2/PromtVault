import { Plus, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PromptCard } from '../components/PromptCard'
import { getApiError, promptsApi } from '../lib/api'
import type { PromptSummary } from '../types'

export function PromptListPage({ favoriteOnly = false }: { favoriteOnly?: boolean }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [prompts, setPrompts] = useState<PromptSummary[]>([])
  const [search, setSearch] = useState(searchParams.get('search') ?? '')
  const [tag, setTag] = useState(searchParams.get('tag') ?? '')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [copiedId, setCopiedId] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        setPrompts(await promptsApi.list({ search: search || undefined, tag: tag || undefined, favorite: favoriteOnly ? true : undefined }))
      } catch (err) {
        setError(getApiError(err))
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [favoriteOnly, search, tag])

  useEffect(() => {
    const next = new URLSearchParams()
    if (search) next.set('search', search)
    if (tag) next.set('tag', tag)
    setSearchParams(next, { replace: true })
  }, [search, tag, setSearchParams])

  const copyPrompt = async (id: string) => {
    const prompt = await promptsApi.get(id)
    await navigator.clipboard.writeText(prompt.content)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(''), 1600)
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950">{favoriteOnly ? 'Favorites' : 'Prompt List'}</h1>
          <p className="text-sm text-slate-500">{favoriteOnly ? 'The prompts you reach for most.' : 'Search, filter, copy, and edit prompts.'}</p>
        </div>
        <Link to="/prompts/new" className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
          <Plus size={17} />
          New prompt
        </Link>
      </div>

      <div className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_220px]">
        <label className="flex items-center rounded-md border border-slate-300 px-3 focus-within:border-slate-900">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, content, category, tags" className="w-full border-0 px-3 py-2 outline-none" />
        </label>
        <input value={tag} onChange={(event) => setTag(event.target.value)} placeholder="Filter by tag" className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-slate-900" />
      </div>

      {copiedId && <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Prompt copied to clipboard.</p>}
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? (
        <p className="text-sm text-slate-500">Loading prompts...</p>
      ) : prompts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-medium text-slate-800">No prompts found</p>
          <p className="mt-1 text-sm text-slate-500">Create one or loosen the filters.</p>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {prompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} onCopy={copyPrompt} />
          ))}
        </div>
      )}
    </section>
  )
}
