import { useState, useCallback } from 'react'
import { getSentiment } from '../utils/api'

export const useSentiment = () => {
  const [sentiment, setSentiment] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const analyzeSentiment = useCallback(async (query) => {
    try {
      setLoading(true)
      setError(null)
      const result = await getSentiment(query)
      setSentiment(result)
      return result
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  return { sentiment, loading, error, analyzeSentiment }
}
