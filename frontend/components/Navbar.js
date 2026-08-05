'use client'

import { Bell, User, Search } from 'lucide-react'

const Navbar = () => {
  return (
    <div className="bg-slate-800 border-b border-slate-700 px-8 py-4 flex items-center justify-between">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search assets..."
            className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6 ml-8">
        <div className="relative cursor-pointer">
          <Bell className="w-6 h-6 text-slate-400 hover:text-white transition-colors" />
          <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></div>
        </div>

        <div className="flex items-center space-x-3 pl-6 border-l border-slate-700">
          <div className="text-right">
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-slate-400">Premium User</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full cursor-pointer flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
