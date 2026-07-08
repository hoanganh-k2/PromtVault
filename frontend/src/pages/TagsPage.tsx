import { Tag as TagIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getApiError, tagsApi } from '../lib/api'
import type { Tag } from '../types'

export function TagsPage() {
  const [tags, setTags] = useState<Tag[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    tagsApi.list().then(setTags).catch((err) => setError(getApiError(err)))
  }, [])

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-950">Tags</h1>
        <p className="text-sm text-slate-500">Browse prompts by workflow, tool, or habit.</p>
      </div>
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {tags.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-medium text-slate-800">No tags yet</p>
          <p className="mt-1 text-sm text-slate-500">Tags appear when you add them to prompts.</p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {tags.map((tag) => (
            <Link key={tag.name} to={`/prompts?tag=${encodeURIComponent(tag.name)}`} className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:border-slate-300">
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
                  <TagIcon size={18} />
                </span>
                <span className="truncate font-medium text-slate-900">{tag.name}</span>
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">{tag.promptCount}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
