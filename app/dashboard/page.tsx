"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Users, TrendingUp, Zap } from "lucide-react"
import { motion } from "framer-motion"
import LayoutWrapper from "@/components/layout-wrapper"
import DashboardHeader from "@/components/dashboard-header"
import SummaryCard from "@/components/summary-card"
import QuickActions from "@/components/quick-actions"
import AddMemberModal from "@/components/add-member-modal"
import { mockUser } from "@/lib/mock-data"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState(mockUser)
  const [showAddMember, setShowAddMember] = useState(false)

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    }
  }, [router])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto">
        <DashboardHeader user={user} />

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="px-4 pt-6 space-y-6">
          <div className="flex items-center justify-between px-2">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
              <p className="text-sm text-muted-foreground mt-1">Welcome back, {user.username}!</p>
            </div>
            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">Active</div>
          </div>

          {/* Summary Cards Grid - Updated to use professional colors and INR */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div variants={itemVariants}>
              <SummaryCard
                title="Total Earnings"
                value={`₹${(user.totalEarnings / 100000).toFixed(1)}L`}
                subtitle="Lifetime"
                icon={<TrendingUp className="w-4 h-4" />}
                color="primary"
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <SummaryCard
                title="Wallet Balance"
                value={`₹${(user.walletBalance / 1000).toFixed(1)}K`}
                subtitle="Available"
                icon={<Zap className="w-4 h-4" />}
                color="secondary"
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <SummaryCard
                title="Direct Referrals"
                value={user.directReferrals.toString()}
                subtitle="Active"
                icon={<Users className="w-4 h-4" />}
                color="emerald"
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <SummaryCard title="Network Size" value={user.networkSize.toString()} subtitle="Total" color="amber" />
            </motion.div>
          </div>

          {/* Monthly Overview Card - Updated colors and INR currency */}
          <motion.div variants={itemVariants} className="bg-card rounded-xl p-4 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-foreground">This Month</h3>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">+18%</span>
            </div>
            <div className="space-y-2">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Monthly Earnings</p>
                <p className="text-2xl font-bold text-foreground">
                  ₹{user.monthlyEarnings.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: "68%" }}></div>
              </div>
              <p className="text-xs text-muted-foreground">On track for ₹31,500 this month</p>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants} className="pt-2">
            <QuickActions />
          </motion.div>
        </motion.div>

        {/* Floating Action Button - Updated to use primary color */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 20 }}
          onClick={() => setShowAddMember(true)}
          className="fixed bottom-32 right-4 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all"
          aria-label="Add member"
        >
          <Plus className="w-6 h-6" />
        </motion.button>

        <AddMemberModal isOpen={showAddMember} onClose={() => setShowAddMember(false)} />
      </div>
    </LayoutWrapper>
  )
}
