'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const HoldingsTable = () => {
  const holdings = [
    { symbol: 'BTC', name: 'Bitcoin', quantity: 0.5, price: 42500, value: 21250, change: 8.5 },
    { symbol: 'ETH', name: 'Ethereum', quantity: 5, price: 2200, value: 11000, change: 12.3 },
    { symbol: 'ADA', name: 'Cardano', quantity: 500, price: 0.95, value: 475, change: -2.1 },
    { symbol: 'XRP', name: 'Ripple', quantity: 1000, price: 0.60, value: 600, change: 5.7 },
  ]

  const chartData = holdings.map(h => ({ symbol: h.symbol, value: h.value }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      {/* Holdings Chart */}
      <div className="card">
        <h2 className="text-xl font-bold text-white mb-6">Asset Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="symbol" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Holdings Table */}
      <div className="card">
        <h2 className="text-xl font-bold text-white mb-6">Your Holdings</h2>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {holdings.map((holding) => (
            <div key={holding.symbol} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-blue-400">{holding.symbol[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-white">{holding.symbol}</p>
                  <p className="text-xs text-slate-400">{holding.quantity} {holding.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-white">${holding.value.toLocaleString()}</p>
                <p className={`text-sm ${holding.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {holding.change >= 0 ? '+' : ''}{holding.change}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HoldingsTable
