import { Lock, Mail, User } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { getApiError } from '../lib/api'

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isRegister = mode === 'register'

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      if (isRegister) {
        await register(email, displayName, password)
      } else {
        await login(email, password)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f6f7f9] lg:grid-cols-[1fr_480px]">
      <section className="hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-2xl font-semibold">PromptVault</p>
          <p className="mt-3 max-w-xl text-slate-300">
            Save the prompts you trust, tag them by workflow, and bring them back when the blank page starts staring.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-sm text-slate-300">
          {['ChatGPT', 'Claude', 'Cursor', 'Codex', 'React', 'Docker'].map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/5 p-3">
              {item}
            </div>
          ))}
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-10">
        <form onSubmit={submit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <p className="text-2xl font-semibold text-slate-950">{isRegister ? 'Create account' : 'Welcome back'}</p>
            <p className="mt-1 text-sm text-slate-500">{isRegister ? 'Start building your prompt library.' : 'Sign in to your personal library.'}</p>
          </div>
          <div className="space-y-4">
            {isRegister && (
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Display name</span>
                <div className="flex items-center rounded-md border border-slate-300 px-3 focus-within:border-slate-900">
                  <User size={17} className="text-slate-400" />
                  <input required minLength={2} value={displayName} onChange={(event) => setDisplayName(event.target.value)} className="w-full border-0 px-3 py-2 outline-none" />
                </div>
              </label>
            )}
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <div className="flex items-center rounded-md border border-slate-300 px-3 focus-within:border-slate-900">
                <Mail size={17} className="text-slate-400" />
                <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full border-0 px-3 py-2 outline-none" />
              </div>
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700">Password</span>
              <div className="flex items-center rounded-md border border-slate-300 px-3 focus-within:border-slate-900">
                <Lock size={17} className="text-slate-400" />
                <input required minLength={8} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full border-0 px-3 py-2 outline-none" />
              </div>
            </label>
          </div>
          {error && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button disabled={isSubmitting} className="mt-5 w-full rounded-md bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">
            {isSubmitting ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'}
          </button>
          <p className="mt-5 text-center text-sm text-slate-500">
            {isRegister ? 'Already have an account?' : 'Need an account?'}{' '}
            <Link className="font-medium text-slate-950 underline" to={isRegister ? '/login' : '/register'}>
              {isRegister ? 'Sign in' : 'Register'}
            </Link>
          </p>
        </form>
      </section>
    </main>
  )
}
