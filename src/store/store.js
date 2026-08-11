import { create } from 'zustand'

const useStore = create((set) => ({
  portfolio: [],
  stocks: [],
  sentiment: {},
  
  addToPortfolio: (stock) => set((state) => ({
    portfolio: [...state.portfolio, { ...stock, id: Date.now() }],
  })),
  
  removeFromPortfolio: (id) => set((state) => ({
    portfolio: state.portfolio.filter(item => item.id !== id),
  })),
  
  updatePortfolio: (id, updates) => set((state) => ({
    portfolio: state.portfolio.map(item => item.id === id ? { ...item, ...updates } : item),
  })),
  
  setStocks: (stocks) => set({ stocks }),
  setSentiment: (sentiment) => set({ sentiment }),
}))

export default useStore
