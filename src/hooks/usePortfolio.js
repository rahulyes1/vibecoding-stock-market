import { useState, useMemo } from 'react'

export const usePortfolio = (portfolio = []) => {
  const [mode, setMode] = useState('view')

  const analytics = useMemo(() => {
    const totalInvested = portfolio.reduce((sum, item) => sum + (item.shares * item.buyPrice), 0)
    const totalValue = portfolio.reduce((sum, item) => sum + (item.shares * item.currentPrice), 0)
    const gain = totalValue - totalInvested
    const gainPercent = totalInvested > 0 ? (gain / totalInvested) * 100 : 0
    const assetAllocation = portfolio.map(item => ({
      name: item.symbol,
      value: item.shares * item.currentPrice,
      percent: ((item.shares * item.currentPrice) / totalValue) * 100,
    }))

    return {
      totalInvested,
      totalValue,
      gain,
      gainPercent,
      assetAllocation,
    }
  }, [portfolio])

  return { analytics, mode, setMode }
}
