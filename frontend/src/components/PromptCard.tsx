import { Copy, Eye, Pencil, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PromptSummary } from '../types'

export function PromptCard({ prompt, onCopy }: { prompt: PromptSummary; onCopy: (id: string) => void }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-base font-semibold text-slate-950">{prompt.title}</h3>
            {prompt.isFavorite && <Star size={16} className="fill-amber-400 text-amber-400" />}
          </div>
          <p className="mt-1 text-sm text-slate-500">{prompt.category}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button type="button" onClick={() => onCopy(prompt.id)} className="rounded-md p-2 text-slate-500 hover:bg-slate-100" title="Copy prompt">
            <Copy size={17} />
          </button>
          <Link to={`/prompts/${prompt.id}`} className="rounded-md p-2 text-slate-500 hover:bg-slate-100" title="Open prompt">
            <Eye size={17} />
          </Link>
          <Link to={`/prompts/${prompt.id}/edit`} className="rounded-md p-2 text-slate-500 hover:bg-slate-100" title="Edit prompt">
            <Pencil size={17} />
          </Link>
        </div>
      </div>
      {prompt.description && <p className="mt-3 line-clamp-2 text-sm text-slate-600">{prompt.description}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {prompt.tags.map((tag) => (
          <Link key={tag} to={`/prompts?tag=${encodeURIComponent(tag)}`} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200">
            {tag}
          </Link>
        ))}
      </div>
    </article>
  )
}
