"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import WalletBalance from "@/components/wallet-balance"
import TransactionList from "@/components/transaction-list"
import WalletActions from "@/components/wallet-actions"
import AddMoneyModal from "@/components/add-money-modal"
import { mockUser, mockTransactions } from "@/lib/mock-data"

export default function WalletPage() {
  const router = useRouter()
  const [showAddMoney, setShowAddMoney] = useState(false)
  const [transactions, setTransactions] = useState(mockTransactions)

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    }
  }, [router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="E-Wallet" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-4 space-y-6"
        >
          <WalletBalance balance={mockUser.walletBalance} />

          <div className="bg-card rounded-xl p-4 border border-border grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Pending</p>
              <p className="font-bold text-lg text-amber-600">₹8,500</p>
            </div>
            <div className="border-l border-r border-border">
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">This Week</p>
                <p className="font-bold text-lg text-emerald-600">₹8,507</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Withdrawals</p>
              <p className="font-bold text-lg text-foreground">₹3,500</p>
            </div>
          </div>

          <div className="space-y-3">
            <WalletActions onAddMoney={() => setShowAddMoney(true)} />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-base font-bold text-foreground">Recent Transactions</h2>
              <a href="#" className="text-xs font-semibold text-primary hover:text-blue-700">
                View All
              </a>
            </div>
            <TransactionList transactions={transactions.slice(0, 5)} />
          </div>
        </motion.div>

        <AddMoneyModal isOpen={showAddMoney} onClose={() => setShowAddMoney(false)} />
      </div>
    </LayoutWrapper>
  )
}
