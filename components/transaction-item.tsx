"use client"

import { motion } from "framer-motion"
import { ArrowDownRight, ArrowUpLeft } from "lucide-react"

interface TransactionItemProps {
  transaction: {
    id: string
    type: "credit" | "debit"
    amount: number
    date: string
    description: string
    source?: string
    destination?: string
    method?: string
  }
}

export default function TransactionItem({ transaction }: TransactionItemProps) {
  const isCredit = transaction.type === "credit"

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: 4 }}
      className={`bg-card rounded-xl p-4 flex items-center justify-between border border-border hover:shadow-md transition-all ${
        isCredit ? "hover:bg-emerald-50" : "hover:bg-red-50"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold flex-shrink-0 ${
            isCredit ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
          }`}
        >
          {isCredit ? <ArrowDownRight className="w-6 h-6" /> : <ArrowUpLeft className="w-6 h-6" />}
        </div>

        <div className="min-w-0">
          <p className="font-semibold text-foreground text-sm">{transaction.description}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {isCredit && transaction.source && `From: ${transaction.source}`}
            {!isCredit && transaction.destination && `To: ${transaction.destination}`}
            {" • "}
            {new Date(transaction.date).toLocaleDateString("en-IN", {
              month: "short",
              day: "numeric",
            })}
          </p>
          {transaction.method && (
            <span className="text-xs text-muted-foreground mt-1 inline-block">
              via <span className="font-medium">{transaction.method}</span>
            </span>
          )}
        </div>
      </div>

      <p
        className={`font-bold text-sm tabular-nums flex-shrink-0 ml-2 ${isCredit ? "text-emerald-600" : "text-red-600"}`}
      >
        {isCredit ? "+" : "-"}₹{transaction.amount.toLocaleString("en-IN")}
      </p>
    </motion.div>
  )
}
