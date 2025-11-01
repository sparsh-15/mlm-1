"use client"

import { motion } from "framer-motion"
import ReferralItem from "./referral-item"

interface Referral {
  id: string
  name: string
  joinDate: string
  status: "active" | "pending" | "inactive"
  level: number
}

interface ReferralListProps {
  referrals: Referral[]
}

export default function ReferralList({ referrals }: ReferralListProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-2">
      {referrals.map((referral) => (
        <ReferralItem key={referral.id} referral={referral} />
      ))}
    </motion.div>
  )
}
