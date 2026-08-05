'use client'

import { ArrowUpRight, ArrowDownLeft } from 'lucide-react'

const RecentTransactions = () => {
  const transactions = [
    { id: 1, type: 'buy', symbol: 'BTC', amount: 21250, date: '2024-01-15', time: '14:30' },
    { id: 2, type: 'sell', symbol: 'ETH', amount: 5500, date: '2024-01-14', time: '10:15' },
    { id: 3, type: 'deposit', symbol: 'USD', amount: 10000, date: '2024-01-13', time: '09:45' },
    { id: 4, type: 'buy', symbol: 'ADA', amount: 475, date: '2024-01-12', time: '16:20' },
    { id: 5, type: 'withdraw', symbol: 'USD', amount: 5000, date: '2024-01-11', time: '11:00' },
  ]

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-white mb-6">Recent Transactions</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-400">Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-400">Asset</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-400">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-400">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-400">Time</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    {tx.type === 'buy' || tx.type === 'deposit' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-400" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-400" />
                    )}
                    <span className="font-medium text-white capitalize">{tx.type}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-white font-mono">{tx.symbol}</td>
                <td className="px-6 py-4 text-white font-semibold">${tx.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-slate-300">{tx.date}</td>
                <td className="px-6 py-4 text-slate-300">{tx.time}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold">Completed</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default RecentTransactions
