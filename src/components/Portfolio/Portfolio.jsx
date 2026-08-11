import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import useStore from '../../store/store'
import { usePortfolio } from '../../hooks/usePortfolio'

const Portfolio = () => {
  const { portfolio, addToPortfolio, removeFromPortfolio } = useStore()
  const { analytics } = usePortfolio(portfolio)
  const [newStock, setNewStock] = useState({ symbol: '', shares: 0, buyPrice: 0, currentPrice: 0 })

  const handleAddStock = (e) => {
    e.preventDefault()
    if (newStock.symbol && newStock.shares > 0) {
      addToPortfolio(newStock)
      setNewStock({ symbol: '', shares: 0, buyPrice: 0, currentPrice: 0 })
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Your Portfolio
        </h2>
        <p className="text-gray-400">Track and manage your investments</p>
      </motion.div>

      {/* Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Invested', value: `$${analytics.totalInvested.toFixed(2)}` },
          { label: 'Current Value', value: `$${analytics.totalValue.toFixed(2)}` },
          { label: 'Gain/Loss', value: `$${analytics.gain.toFixed(2)}`, color: analytics.gain >= 0 ? 'emerald' : 'red' },
          { label: 'Return %', value: `${analytics.gainPercent.toFixed(2)}%`, color: analytics.gainPercent >= 0 ? 'emerald' : 'red' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-2xl"
          >
            <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
            <p className={`text-2xl font-bold ${
              stat.color === 'emerald' ? 'text-emerald-400' :
              stat.color === 'red' ? 'text-red-400' :
              'text-white'
            }`}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Add Stock Form */}
      <motion.form
        onSubmit={handleAddStock}
        className="glass p-6 rounded-2xl space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h3 className="text-xl font-bold text-white mb-4">Add Stock</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <input
            type="text"
            placeholder="Symbol"
            value={newStock.symbol}
            onChange={(e) => setNewStock({ ...newStock, symbol: e.target.value.toUpperCase() })}
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
          <input
            type="number"
            placeholder="Shares"
            value={newStock.shares}
            onChange={(e) => setNewStock({ ...newStock, shares: parseFloat(e.target.value) })}
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
          <input
            type="number"
            placeholder="Buy Price"
            value={newStock.buyPrice}
            onChange={(e) => setNewStock({ ...newStock, buyPrice: parseFloat(e.target.value) })}
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
          <input
            type="number"
            placeholder="Current Price"
            value={newStock.currentPrice}
            onChange={(e) => setNewStock({ ...newStock, currentPrice: parseFloat(e.target.value) })}
            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
          <motion.button
            type="submit"
            className="bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg px-4 py-2 text-white font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus size={18} /> Add
          </motion.button>
        </div>
      </motion.form>

      {/* Portfolio List */}
      <div className="space-y-3">
        <AnimatePresence>
          {portfolio.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="glass p-4 rounded-lg flex items-center justify-between"
            >
              <div className="flex-1">
                <p className="font-bold text-white">{item.symbol}</p>
                <p className="text-sm text-gray-400">{item.shares} shares @ ${item.buyPrice}</p>
              </div>
              <div className="text-right mr-4">
                <p className="font-bold text-white">${(item.shares * item.currentPrice).toFixed(2)}</p>
                <p className="text-sm text-emerald-400">+${((item.currentPrice - item.buyPrice) * item.shares).toFixed(2)}</p>
              </div>
              <motion.button
                onClick={() => removeFromPortfolio(item.id)}
                className="text-red-400 hover:bg-red-500/20 p-2 rounded-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 size={18} />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {portfolio.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass p-12 rounded-2xl text-center"
        >
          <p className="text-gray-400 text-lg">No stocks in portfolio. Start adding some! 🚀</p>
        </motion.div>
      )}
    </div>
  )
}

export default Portfolio
