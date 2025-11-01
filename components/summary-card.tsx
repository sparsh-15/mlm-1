"use client"

import type React from "react"

import { motion } from "framer-motion"

interface SummaryCardProps {
  title: string
  value: string
  subtitle?: string
  icon?: React.ReactNode
  color: "primary" | "secondary" | "emerald" | "amber"
}

const colorStyles = {
  primary: "bg-primary text-white border-blue-900/20",
  secondary: "bg-secondary text-white border-teal-900/20",
  emerald: "bg-emerald-600 text-white border-emerald-900/20",
  amber: "bg-amber-600 text-white border-amber-900/20",
}

export default function SummaryCard({ title, value, subtitle, icon, color }: SummaryCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`${colorStyles[color]} rounded-xl p-4 shadow-sm border transition-all`}
    >
      <div className="flex items-start justify-between mb-2">
        <p className="text-xs font-semibold opacity-90 uppercase tracking-wide">{title}</p>
        {icon && <div className="opacity-75">{icon}</div>}
      </div>
      <p className="text-3xl font-bold mb-1">{value}</p>
      {subtitle && <p className="text-xs opacity-80">{subtitle}</p>}
    </motion.div>
  )
}
