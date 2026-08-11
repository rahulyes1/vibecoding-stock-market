import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useSentiment } from '../../hooks/useSentiment'

const Sentiment = () => {
  const { sentiment, loading, analyzeSentiment } = useSentiment()
  const [query, setQuery] = useState('')

  const handleAnalyze = async (e) => {
    e.preventDefault()
    if (query.trim()) {
      await analyzeSentiment(query)
    }
  }

  const sentimentColors = {
    bullish: 'from-emerald-500 to-teal-500',
    neutral: 'from-yellow-500 to-orange-500',
    bearish: 'from-red-500 to-pink-500',
  }

  const sentimentEmojis = {
    bullish: '📈',
    neutral: '➡️',
    bearish: '📉',
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Market Sentiment
        </h2>
        <p className="text-gray-400">AI-powered market analysis and vibe check</p>
      </motion.div>

      {/* Search Form */}
      <motion.form
        onSubmit={handleAnalyze}
        className="glass p-6 rounded-2xl space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What's the market vibe? Ask about stocks, sectors, or general sentiment..."
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 resize-none"
          rows="3"
        />
        <motion.button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg px-4 py-3 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Sparkles size={20} /> {loading ? 'Analyzing...' : 'Analyze Sentiment'}
        </motion.button>
      </motion.form>

      {/* Results */}
      {sentiment && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className={`glass p-8 rounded-2xl bg-gradient-to-r ${sentimentColors[sentiment.sentiment]} bg-opacity-20 border border-${sentiment.sentiment === 'bullish' ? 'emerald' : sentiment.sentiment === 'bearish' ? 'red' : 'yellow'}-500/30`}>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">{sentimentEmojis[sentiment.sentiment]}</span>
              <div>
                <p className="text-sm text-gray-400">Market Sentiment</p>
                <p className="text-3xl font-bold text-white capitalize">{sentiment.sentiment}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-gray-300">{sentiment.analysis}</p>
              <div className="flex items-center gap-2 mt-4">
                <div className="h-2 bg-white/10 rounded-full flex-1">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(sentiment.confidence || 0) * 100}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${sentimentColors[sentiment.sentiment]}`}
                  />
                </div>
                <span className="text-sm font-semibold">{Math.round((sentiment.confidence || 0) * 100)}% confidence</span>
              </div>
            </div>
          </div>

          {/* Heatmap placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-white mb-4">Sector Heatmap</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Tech', 'Finance', 'Energy', 'Healthcare', 'Retail', 'Crypto', 'Real Estate', 'Utilities'].map((sector, i) => (
                <motion.div
                  key={sector}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={`p-4 rounded-lg text-center font-semibold ${
                    Math.random() > 0.5 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {sector}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default Sentiment
