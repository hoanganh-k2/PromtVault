import { Copy, Pencil, Star, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getApiError, promptsApi } from '../lib/api'
import type { Prompt } from '../types'

export function PromptDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!id) return
    promptsApi.get(id).then(setPrompt).catch((err) => setError(getApiError(err)))
  }, [id])

  const copy = async () => {
    if (!prompt) return
    await navigator.clipboard.writeText(prompt.content)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const remove = async () => {
    if (!id || !window.confirm('Delete this prompt?')) return
    await promptsApi.remove(id)
    navigate('/prompts')
  }

  if (error) {
    return <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
  }

  if (!prompt) {
    return <p className="text-sm text-slate-500">Loading prompt...</p>
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-950">{prompt.title}</h1>
            {prompt.isFavorite && <Star size={18} className="fill-amber-400 text-amber-400" />}
          </div>
          <p className="mt-1 text-sm text-slate-500">{prompt.category}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={copy} className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Copy size={17} />
            Copy
          </button>
          <Link to={`/prompts/${prompt.id}/edit`} className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Pencil size={17} />
            Edit
          </Link>
          <button onClick={remove} className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50">
            <Trash2 size={17} />
            Delete
          </button>
        </div>
      </div>
      {copied && <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Prompt copied to clipboard.</p>}
      {prompt.description && <p className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700 shadow-sm">{prompt.description}</p>}
      <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-950 p-5 text-sm leading-6 text-slate-100 shadow-sm">
        {prompt.content}
      </pre>
      <div className="flex flex-wrap gap-2">
        {prompt.tags.map((tag) => (
          <Link key={tag} to={`/prompts?tag=${encodeURIComponent(tag)}`} className="rounded-md bg-white px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">
            {tag}
          </Link>
        ))}
      </div>
    </section>
  )
}
