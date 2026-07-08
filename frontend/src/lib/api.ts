import axios from 'axios'
import type { AuthResponse, Prompt, PromptSummary, Tag, UpsertPrompt } from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('promptvault_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authApi = {
  register: (payload: { email: string; displayName: string; password: string }) =>
    api.post<AuthResponse>('/auth/register', payload).then((response) => response.data),
  login: (payload: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', payload).then((response) => response.data),
}

export const promptsApi = {
  list: (params?: { search?: string; tag?: string; favorite?: boolean }) =>
    api.get<PromptSummary[]>('/prompts', { params }).then((response) => response.data),
  get: (id: string) => api.get<Prompt>(`/prompts/${id}`).then((response) => response.data),
  create: (payload: UpsertPrompt) => api.post<Prompt>('/prompts', payload).then((response) => response.data),
  update: (id: string, payload: UpsertPrompt) =>
    api.put<Prompt>(`/prompts/${id}`, payload).then((response) => response.data),
  remove: (id: string) => api.delete(`/prompts/${id}`),
}

export const tagsApi = {
  list: () => api.get<Tag[]>('/tags').then((response) => response.data),
}

export function getApiError(error: unknown) {
  if (axios.isAxiosError(error)) {
    return (error.response?.data as { message?: string } | undefined)?.message ?? error.message
  }
  return 'Unexpected error. Please try again.'
}
