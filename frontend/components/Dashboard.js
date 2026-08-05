'use client'

import PortfolioOverview from './PortfolioOverview'
import PortfolioChart from './PortfolioChart'
import HoldingsTable from './HoldingsTable'
import RecentTransactions from './RecentTransactions'

const Dashboard = () => {
  return (
    <div className="p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back! Here's your portfolio overview.</p>
        </div>

        <PortfolioOverview />
        <PortfolioChart />
        <HoldingsTable />
        <RecentTransactions />
      </div>
    </div>
  )
}

export default Dashboard
