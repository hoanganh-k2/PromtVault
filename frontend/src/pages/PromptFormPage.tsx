import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PromptForm } from '../components/PromptForm'
import { getApiError, promptsApi } from '../lib/api'
import type { Prompt, UpsertPrompt } from '../types'

export function PromptFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [prompt, setPrompt] = useState<Prompt | undefined>()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(Boolean(id))
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!id) return
    promptsApi
      .get(id)
      .then(setPrompt)
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [id])

  const submit = async (payload: UpsertPrompt) => {
    setIsSubmitting(true)
    setError('')
    try {
      const saved = id ? await promptsApi.update(id, payload) : await promptsApi.create(payload)
      navigate(`/prompts/${saved.id}`)
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-950">{id ? 'Edit Prompt' : 'Create Prompt'}</h1>
        <p className="text-sm text-slate-500">{id ? 'Tune the prompt and keep the useful parts close.' : 'Add a reusable prompt to the vault.'}</p>
      </div>
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-sm text-slate-500">Loading prompt...</p> : <PromptForm initialPrompt={prompt} onSubmit={submit} isSubmitting={isSubmitting} />}
    </section>
  )
}
