"use client"

import { motion } from "framer-motion"
import { TrendingUp } from "lucide-react"

interface WalletBalanceProps {
  balance: number
}

export default function WalletBalance({ balance }: WalletBalanceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-primary text-white rounded-xl p-8 shadow-md border border-blue-900/20"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm font-semibold opacity-90 mb-1">Available Balance</p>
          <h1 className="text-5xl font-bold">₹{balance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</h1>
        </div>
        <div className="bg-white/20 p-3 rounded-lg">
          <TrendingUp className="w-6 h-6" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/30">
        <div>
          <p className="text-xs font-medium opacity-75 mb-1">Lifetime</p>
          <p className="font-bold text-lg">₹1,56,250</p>
        </div>
        <div>
          <p className="text-xs font-medium opacity-75 mb-1">This Month</p>
          <p className="font-bold text-lg">₹21,500</p>
        </div>
        <div>
          <p className="text-xs font-medium opacity-75 mb-1">Last 7 Days</p>
          <p className="font-bold text-lg">₹8,507</p>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-white/30 flex items-center justify-between">
        <div>
          <p className="text-xs opacity-75 mb-1">Account Status</p>
          <p className="text-sm font-semibold">Active & Verified ✓</p>
        </div>
        <div className="w-3 h-3 bg-emerald-300 rounded-full animate-pulse"></div>
      </div>
    </motion.div>
  )
}
