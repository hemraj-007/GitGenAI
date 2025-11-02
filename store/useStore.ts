import { create } from 'zustand'
import { Session } from 'next-auth'

interface UserState {
  user: Session['user'] | null
  subscription: {
    plan: 'free' | 'pro'
    usage: {
      readme: number
      summary: number
    }
    limit: {
      readme: number
      summary: number
    }
  } | null
  setUser: (user: Session['user'] | null) => void
  setSubscription: (subscription: UserState['subscription']) => void
}

export const useStore = create<UserState>((set) => ({
  user: null,
  subscription: null,
  setUser: (user) => set({ user }),
  setSubscription: (subscription) => set({ subscription }),
}))

