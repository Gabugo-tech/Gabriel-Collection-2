'use client'

import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, DollarSign, Target, PieChart as PieChartIcon } from 'lucide-react'

const PortfolioOverview = ({ data = [] }) => {
  const chartData = [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 3000 },
    { month: 'Mar', value: 5000 },
    { month: 'Apr', value: 6000 },
    { month: 'May', value: 7500 },
    { month: 'Jun', value: 9000 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Total Balance */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium">Total Balance</p>
            <h3 className="text-3xl font-bold text-white mt-2">$24,500</h3>
            <p className="text-green-400 text-sm mt-2">+12.5% this month</p>
          </div>
          <DollarSign className="w-12 h-12 text-blue-500" />
        </div>
      </div>

      {/* Daily Gain */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium">Today's Gain</p>
            <h3 className="text-3xl font-bold text-white mt-2">+$1,250</h3>
            <p className="text-green-400 text-sm mt-2">+5.1% change</p>
          </div>
          <TrendingUp className="w-12 h-12 text-green-500" />
        </div>
      </div>

      {/* Portfolio Value */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-medium">Holdings Value</p>
            <h3 className="text-3xl font-bold text-white mt-2">$21,800</h3>
            <p className="text-blue-400 text-sm mt-2">15 Assets</p>
          </div>
          <PieChartIcon className="w-12 h-12 text-purple-500" />
        </div>
      </div>
    </div>
  )
}

export default PortfolioOverview
