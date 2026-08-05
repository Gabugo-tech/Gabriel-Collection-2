'use client'

import Link from 'next/link'
import { LayoutDashboard, BarChart3, Wallet, Settings, LogOut, TrendingUp } from 'lucide-react'

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
    { icon: Wallet, label: 'Portfolio', href: '/portfolio' },
    { icon: TrendingUp, label: 'Markets', href: '/markets' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ]

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-700 p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          InvestPro
        </h1>
      </div>

      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <div className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer">
              <item.icon className="w-5 h-5 text-blue-400" />
              <span className="text-white font-medium">{item.label}</span>
            </div>
          </Link>
        ))}
      </nav>

      <div className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer text-slate-300">
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </div>
    </div>
  )
}

export default Sidebar
