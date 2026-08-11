import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StockCard = ({ stock }) => {
  const isPositive = stock.change >= 0

  return (
    <motion.div
      className="glass p-6 rounded-2xl hover:shadow-lg hover:shadow-purple-500/20 transition-all cursor-pointer"
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">{stock.symbol}</h3>
          <p className="text-sm text-gray-400">{stock.name}</p>
        </div>
        <div className={`p-2 rounded-lg ${isPositive ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
          {isPositive ? (
            <TrendingUp className="text-emerald-400" size={20} />
          ) : (
            <TrendingDown className="text-red-400" size={20} />
          )}
        </div>
      </div>

      <div className="space-y-2">
        <motion.div
          key={stock.price}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text"
        >
          ${stock.price?.toFixed(2) || 'N/A'}
        </motion.div>
        <p className={`text-lg font-semibold ${
          isPositive ? 'text-emerald-400' : 'text-red-400'
        }`}>
          {isPositive ? '+' : ''}{stock.change?.toFixed(2)} ({stock.changePercent?.toFixed(2)}%)
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-xs text-gray-400">
        <span>High: ${stock.high?.toFixed(2)}</span>
        <span>Low: ${stock.low?.toFixed(2)}</span>
      </div>
    </motion.div>
  )
}

export default StockCard
