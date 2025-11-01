"use client"

import { motion } from "framer-motion"
import { CheckCircle, Clock, XCircle } from "lucide-react"

interface Transaction {
  id: string
  user: string
  type: string
  amount: number
  date: string
  status: "completed" | "pending" | "failed"
}

interface AdminTransactionTableProps {
  transactions: Transaction[]
}

const statusConfig = {
  completed: { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
  pending: { icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50" },
  failed: { icon: XCircle, color: "text-red-600", bg: "bg-red-50" },
}

export default function AdminTransactionTable({ transactions }: AdminTransactionTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">User</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Type</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Amount</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => {
            const StatusIcon = statusConfig[transaction.status].icon
            const statusClass = statusConfig[transaction.status]

            return (
              <motion.tr
                key={transaction.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-4 text-sm text-gray-900">{transaction.user}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{transaction.type}</td>
                <td className="py-3 px-4 text-sm font-semibold text-gray-900">${transaction.amount}</td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {new Date(transaction.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "2-digit",
                  })}
                </td>
                <td className="py-3 px-4">
                  <div className={`flex items-center gap-2 w-fit px-3 py-1 rounded-full ${statusClass.bg}`}>
                    <StatusIcon className={`w-4 h-4 ${statusClass.color}`} />
                    <span className={`text-xs font-semibold capitalize ${statusClass.color}`}>
                      {transaction.status}
                    </span>
                  </div>
                </td>
              </motion.tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
