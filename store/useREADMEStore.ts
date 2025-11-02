import { create } from 'zustand'

interface READMEState {
  repoUrl: string
  readmeContent: string
  summary: string
  isLoading: boolean
  error: string | null
  setRepoUrl: (url: string) => void
  setREADME: (content: string) => void
  setSummary: (summary: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

const initialState = {
  repoUrl: '',
  readmeContent: '',
  summary: '',
  isLoading: false,
  error: null,
}

export const useREADMEStore = create<READMEState>((set) => ({
  ...initialState,
  setRepoUrl: (url) => set({ repoUrl: url }),
  setREADME: (content) => set({ readmeContent: content }),
  setSummary: (summary) => set({ summary }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}))

