"use client"

import { motion } from "framer-motion"

const paymentMethods = [
  {
    id: "upi",
    name: "UPI",
    description: "Google Pay, PhonePe, Paytm",
    icon: "📱",
    badge: "Popular",
  },
  {
    id: "paytm",
    name: "Paytm Wallet",
    description: "Instant transfer to Paytm account",
    icon: "💰",
    badge: "Fast",
  },
  {
    id: "netbanking",
    name: "Net Banking",
    description: "Direct bank transfer via Net Banking",
    icon: "🏦",
    badge: "Secure",
  },
  {
    id: "card",
    name: "Debit/Credit Card",
    description: "Visa, Mastercard, Rupay cards",
    icon: "💳",
    badge: null,
  },
]

interface PaymentOptionsProps {
  onSelect: (method: string) => void
}

export default function PaymentOptions({ onSelect }: PaymentOptionsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-3">
      {paymentMethods.map((method) => (
        <motion.button
          key={method.id}
          variants={itemVariants}
          whileHover={{ scale: 1.02, boxShadow: "0 4px 12px rgba(30, 58, 138, 0.1)" }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(method.id)}
          className="w-full bg-card rounded-xl p-4 border border-border hover:border-primary transition-all flex items-center gap-4 group"
        >
          <div className="text-3xl group-hover:scale-110 transition-transform">{method.icon}</div>
          <div className="text-left flex-grow">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground">{method.name}</h3>
              {method.badge && (
                <span className="text-xs font-bold px-2 py-0.5 bg-accent text-accent-foreground rounded-full">
                  {method.badge}
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{method.description}</p>
          </div>
          <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</div>
        </motion.button>
      ))}
    </motion.div>
  )
}
