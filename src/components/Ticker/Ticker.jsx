import { useStocks } from '../../hooks/useStocks'
import { motion } from 'framer-motion'
import StockCard from './StockCard'

const Ticker = () => {
  const { stocks, loading } = useStocks(['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN', 'NVDA'])

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Live Market Ticker
        </h2>
        <p className="text-gray-400">Real-time stock prices with smooth animations</p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-96">
          <div className="animate-pulse text-2xl text-purple-400">📊 Loading market data...</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stocks.map((stock, index) => (
            <motion.div
              key={stock.symbol}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <StockCard stock={stock} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Ticker
