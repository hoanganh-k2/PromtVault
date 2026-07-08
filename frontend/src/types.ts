export type UserProfile = {
  id: string
  email: string
  displayName: string
}

export type AuthResponse = {
  token: string
  expiresAt: string
  user: UserProfile
}

export type PromptSummary = {
  id: string
  title: string
  description?: string | null
  category: string
  tags: string[]
  isFavorite: boolean
  createdAt: string
  updatedAt: string
}

export type Prompt = PromptSummary & {
  content: string
}

export type UpsertPrompt = {
  title: string
  description?: string
  content: string
  category: string
  tags: string[]
  isFavorite: boolean
}

export type Tag = {
  name: string
  promptCount: number
}
