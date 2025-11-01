"use client"

import { motion } from "framer-motion"
import { Plus, Send } from "lucide-react"

interface WalletActionsProps {
  onAddMoney: () => void
}

export default function WalletActions({ onAddMoney }: WalletActionsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-2 gap-3">
      <motion.button
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onAddMoney}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-colors shadow-md"
      >
        <Plus className="w-6 h-6" />
        <span className="font-semibold text-sm">Add Money</span>
      </motion.button>

      <motion.button
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="bg-purple-600 hover:bg-purple-700 text-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-colors shadow-md"
      >
        <Send className="w-6 h-6" />
        <span className="font-semibold text-sm">Withdraw</span>
      </motion.button>
    </motion.div>
  )
}
