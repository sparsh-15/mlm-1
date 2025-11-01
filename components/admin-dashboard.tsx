"use client"

import { motion } from "framer-motion"
import { LogOut, Users, TrendingUp, Clock, DollarSign } from "lucide-react"
import AdminTransactionTable from "./admin-transaction-table"

interface AdminDashboardProps {
  onLogout: () => void
  adminUser: string
}

const mockAdminStats = [
  {
    label: "Total Members",
    value: "1,234",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    label: "Active Members",
    value: "956",
    icon: TrendingUp,
    color: "bg-green-100 text-green-600",
  },
  {
    label: "Pending Payouts",
    value: "$45,320",
    icon: Clock,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    label: "Wallet Summary",
    value: "$125,680",
    icon: DollarSign,
    color: "bg-purple-100 text-purple-600",
  },
]

const mockTransactions = [
  {
    id: "1",
    user: "John Doe",
    type: "Commission",
    amount: 500,
    date: "2024-10-20",
    status: "completed",
  },
  {
    id: "2",
    user: "Alice Johnson",
    type: "Withdrawal",
    amount: 1000,
    date: "2024-10-19",
    status: "completed",
  },
  {
    id: "3",
    user: "Bob Smith",
    type: "Bonus",
    amount: 750,
    date: "2024-10-18",
    status: "pending",
  },
  {
    id: "4",
    user: "Carol White",
    type: "Commission",
    amount: 600,
    date: "2024-10-17",
    status: "completed",
  },
  {
    id: "5",
    user: "David Brown",
    type: "Withdrawal",
    amount: 1500,
    date: "2024-10-16",
    status: "failed",
  },
  {
    id: "6",
    user: "Emma Davis",
    type: "Commission",
    amount: 450,
    date: "2024-10-15",
    status: "completed",
  },
  {
    id: "7",
    user: "Frank Miller",
    type: "Bonus",
    amount: 800,
    date: "2024-10-14",
    status: "pending",
  },
  {
    id: "8",
    user: "Grace Lee",
    type: "Commission",
    amount: 550,
    date: "2024-10-13",
    status: "completed",
  },
  {
    id: "9",
    user: "Henry Wilson",
    type: "Withdrawal",
    amount: 2000,
    date: "2024-10-12",
    status: "completed",
  },
  {
    id: "10",
    user: "Iris Taylor",
    type: "Commission",
    amount: 400,
    date: "2024-10-11",
    status: "completed",
  },
]

export default function AdminDashboard({ onLogout, adminUser }: AdminDashboardProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-sm text-gray-600">Logged in as {adminUser}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onLogout}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 text-gray-600" />
        </motion.button>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="p-6 space-y-6 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockAdminStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Last 10 Transactions</h2>
          <AdminTransactionTable transactions={mockTransactions} />
        </motion.div>
      </motion.div>
    </div>
  )
}
