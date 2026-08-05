'use client'

const Markets = () => {
  const marketData = [
    { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 42500, change24h: 5.2, marketCap: 832000000000, volume: 28000000000 },
    { id: 2, name: 'Ethereum', symbol: 'ETH', price: 2200, change24h: 3.8, marketCap: 264000000000, volume: 12000000000 },
    { id: 3, name: 'Cardano', symbol: 'ADA', price: 0.95, change24h: -1.2, marketCap: 33000000000, volume: 420000000 },
    { id: 4, name: 'Ripple', symbol: 'XRP', price: 0.60, change24h: 2.1, marketCap: 32000000000, volume: 1500000000 },
    { id: 5, name: 'Litecoin', symbol: 'LTC', price: 85, change24h: 1.5, marketCap: 12000000000, volume: 650000000 },
  ]

  return (
    <div className="p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">Markets</h1>
        <p className="text-slate-400 mb-8">Real-time market data and crypto prices</p>

        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="px-6 py-3 text-left font-semibold text-slate-400">Name</th>
                  <th className="px-6 py-3 text-left font-semibold text-slate-400">Price</th>
                  <th className="px-6 py-3 text-left font-semibold text-slate-400">24h Change</th>
                  <th className="px-6 py-3 text-left font-semibold text-slate-400">Market Cap</th>
                  <th className="px-6 py-3 text-left font-semibold text-slate-400">24h Volume</th>
                  <th className="px-6 py-3 text-left font-semibold text-slate-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {marketData.map((asset) => (
                  <tr key={asset.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-white">{asset.name}</p>
                        <p className="text-sm text-slate-400">{asset.symbol}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-white font-semibold">${asset.price.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`${asset.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">${(asset.marketCap / 1000000000).toFixed(0)}B</td>
                    <td className="px-6 py-4 text-slate-300">${(asset.volume / 1000000000).toFixed(2)}B</td>
                    <td className="px-6 py-4">
                      <button className="btn-primary text-sm py-1 px-3">
                        Trade
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Markets
