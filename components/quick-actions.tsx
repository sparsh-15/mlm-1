"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { GitBranch, Wallet, FileText, Share2 } from "lucide-react"

const actions = [
  { href: "/genealogy", label: "Genealogy", icon: GitBranch, color: "from-blue-100 to-blue-200" },
  { href: "/wallet", label: "Wallet", icon: Wallet, color: "from-cyan-100 to-cyan-200" },
  { href: "/reports", label: "Reports", icon: FileText, color: "from-emerald-100 to-emerald-200" },
  { href: "/referrals", label: "Referral", icon: Share2, color: "from-amber-100 to-amber-200" },
]

export default function QuickActions() {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-slate-900">Quick Access</p>
      <div className="grid grid-cols-4 gap-2">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <motion.div
              key={action.href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                href={action.href}
                className={`flex flex-col items-center justify-center p-3 bg-gradient-to-br ${action.color} rounded-xl border border-slate-200 hover:shadow-md hover:-translate-y-1 transition-all`}
              >
                <Icon className="w-5 h-5 text-blue-700 mb-1" />
                <span className="text-xs font-semibold text-slate-700 text-center leading-tight">{action.label}</span>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
