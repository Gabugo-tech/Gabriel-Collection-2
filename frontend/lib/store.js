import create from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  
  setUser: (user, token) => set({
    user,
    token,
    isAuthenticated: !!token,
  }),
  
  logout: () => set({
    user: null,
    token: null,
    isAuthenticated: false,
  }),
}))

export const usePortfolioStore = create((set) => ({
  portfolio: null,
  holdings: [],
  transactions: [],
  
  setPortfolio: (portfolio) => set({ portfolio }),
  setHoldings: (holdings) => set({ holdings }),
  setTransactions: (transactions) => set({ transactions }),
}))
