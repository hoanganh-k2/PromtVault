import { Save, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Prompt, UpsertPrompt } from '../types'

type PromptFormProps = {
  initialPrompt?: Prompt
  onSubmit: (payload: UpsertPrompt) => Promise<void>
  isSubmitting: boolean
}

const categories = ['ChatGPT', 'Claude', 'Cursor', 'Codex', 'React', 'Docker', 'GitHub', 'General']

export function PromptForm({ initialPrompt, onSubmit, isSubmitting }: PromptFormProps) {
  const [title, setTitle] = useState(initialPrompt?.title ?? '')
  const [description, setDescription] = useState(initialPrompt?.description ?? '')
  const [content, setContent] = useState(initialPrompt?.content ?? '')
  const [category, setCategory] = useState(initialPrompt?.category ?? 'ChatGPT')
  const [tags, setTags] = useState(initialPrompt?.tags.join(', ') ?? '')
  const [isFavorite, setIsFavorite] = useState(initialPrompt?.isFavorite ?? false)

  const tagList = useMemo(
    () =>
      tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    [tags],
  )

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    await onSubmit({ title, description, content, category, tags: tagList, isFavorite })
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Title</span>
          <input required minLength={2} maxLength={140} value={title} onChange={(event) => setTitle(event.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-slate-900" />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-slate-900">
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="space-y-2 block">
        <span className="text-sm font-medium text-slate-700">Description</span>
        <input maxLength={500} value={description} onChange={(event) => setDescription(event.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-slate-900" />
      </label>

      <label className="space-y-2 block">
        <span className="text-sm font-medium text-slate-700">Prompt content</span>
        <textarea required minLength={5} value={content} onChange={(event) => setContent(event.target.value)} rows={12} className="w-full resize-y rounded-md border border-slate-300 px-3 py-2 font-mono text-sm outline-none focus:border-slate-900" />
      </label>

      <label className="space-y-2 block">
        <span className="text-sm font-medium text-slate-700">Tags</span>
        <input value={tags} onChange={(event) => setTags(event.target.value)} placeholder="chatgpt, coding, docker" className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-slate-900" />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={() => setIsFavorite((value) => !value)} className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium ${isFavorite ? 'border-amber-300 bg-amber-50 text-amber-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
          <Star size={17} className={isFavorite ? 'fill-amber-400' : ''} />
          Favorite
        </button>
        <button disabled={isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">
          <Save size={17} />
          {isSubmitting ? 'Saving...' : 'Save prompt'}
        </button>
      </div>
    </form>
  )
}
