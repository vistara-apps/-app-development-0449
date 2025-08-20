import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: {
    userId: 'demo-user',
    email: 'demo@canvasflow.com',
    subscriptionTier: 'free',
    createdAt: new Date().toISOString(),
  },
  login: (userData) => set({ user: userData }),
  logout: () => set({ user: null }),
}))