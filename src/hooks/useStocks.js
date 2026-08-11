import { useState, useEffect } from 'react'
import { getQuote, getCompanyProfile } from '../utils/api'

export const useStocks = (symbols = ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN']) => {
  const [stocks, setStocks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        setLoading(true)
        const stocksData = await Promise.all(
          symbols.map(async (symbol) => {
            const quote = await getQuote(symbol)
            const profile = await getCompanyProfile(symbol)
            return {
              symbol,
              name: profile.data.name || symbol,
              price: quote.data.c,
              change: quote.data.d,
              changePercent: quote.data.dp,
              high: quote.data.h,
              low: quote.data.l,
            }
          })
        )
        setStocks(stocksData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStocks()
    const interval = setInterval(fetchStocks, 60000) // Refresh every minute
    return () => clearInterval(interval)
  }, [symbols.join(',')])

  return { stocks, loading, error }
}
