'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('holdings')

  const holdings = [
    { id: 1, symbol: 'BTC', name: 'Bitcoin', quantity: 0.5, price: 42500, value: 21250, change: 8.5 },
    { id: 2, symbol: 'ETH', name: 'Ethereum', quantity: 5, price: 2200, value: 11000, change: 12.3 },
    { id: 3, symbol: 'ADA', name: 'Cardano', quantity: 500, price: 0.95, value: 475, change: -2.1 },
  ]

  return (
    <div className="p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Portfolio</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          {['holdings', 'watchlist', 'history'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Holdings Table */}
        {activeTab === 'holdings' && (
          <div className="card">
            <h2 className="text-2xl font-bold text-white mb-6">Your Holdings</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="px-6 py-3 text-left font-semibold text-slate-400">Asset</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-400">Quantity</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-400">Price</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-400">Value</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-400">Change</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-400">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((holding) => (
                    <tr key={holding.id} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-white">{holding.symbol}</p>
                          <p className="text-sm text-slate-400">{holding.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-white">{holding.quantity}</td>
                      <td className="px-6 py-4 text-white">${holding.price.toLocaleString()}</td>
                      <td className="px-6 py-4 text-white font-semibold">${holding.value.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`${holding.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {holding.change >= 0 ? '+' : ''}{holding.change}%
                        </span>
                      </td>
                      <td className="px-6 py-4 flex space-x-2">
                        <button className="p-2 bg-green-500/20 hover:bg-green-500/30 rounded-lg transition-colors">
                          <Plus className="w-4 h-4 text-green-400" />
                        </button>
                        <button className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors">
                          <Minus className="w-4 h-4 text-red-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Watchlist Tab */}
        {activeTab === 'watchlist' && (
          <div className="card">
            <h2 className="text-2xl font-bold text-white mb-6">Watchlist</h2>
            <p className="text-slate-400">Your watchlist is empty. Add assets to track them.</p>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="card">
            <h2 className="text-2xl font-bold text-white mb-6">Transaction History</h2>
            <p className="text-slate-400">All your transactions will appear here.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Portfolio
