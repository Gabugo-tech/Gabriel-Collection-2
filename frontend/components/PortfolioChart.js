'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const PortfolioChart = () => {
  const data = [
    { date: 'Jan 1', BTC: 4000, ETH: 2400, ADA: 1200 },
    { date: 'Jan 8', BTC: 4500, ETH: 2600, ADA: 1400 },
    { date: 'Jan 15', BTC: 5200, ETH: 3000, ADA: 1600 },
    { date: 'Jan 22', BTC: 6000, ETH: 3200, ADA: 1800 },
    { date: 'Jan 29', BTC: 6500, ETH: 3500, ADA: 2000 },
    { date: 'Feb 5', BTC: 7200, ETH: 3800, ADA: 2200 },
    { date: 'Feb 12', BTC: 8000, ETH: 4200, ADA: 2500 },
  ]

  return (
    <div className="card mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">Portfolio Performance</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis dataKey="date" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
            labelStyle={{ color: '#fff' }}
          />
          <Legend />
          <Line type="monotone" dataKey="BTC" stroke="#f59e0b" strokeWidth={2} />
          <Line type="monotone" dataKey="ETH" stroke="#8b5cf6" strokeWidth={2} />
          <Line type="monotone" dataKey="ADA" stroke="#06b6d4" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PortfolioChart
