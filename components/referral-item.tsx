"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Clock, XCircle, TrendingUp, MapPin } from "lucide-react"

interface ReferralItemProps {
  referral: {
    id: string
    name: string
    joinDate: string
    status: "active" | "pending" | "inactive"
    level: number
    earnings?: number
    members?: number
    location?: string
  }
}

const statusConfig = {
  active: {
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-white hover:bg-emerald-50",
    badge: "bg-emerald-100",
    label: "Active",
  },
  pending: {
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-white hover:bg-amber-50",
    badge: "bg-amber-100",
    label: "Pending",
  },
  inactive: {
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-white hover:bg-red-50",
    badge: "bg-red-100",
    label: "Inactive",
  },
}

export default function ReferralItem({ referral }: ReferralItemProps) {
  const config = statusConfig[referral.status]
  const StatusIcon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: 3, y: -2 }}
      className={`${config.bg} rounded-xl p-4 border border-border transition-all shadow-sm`}
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground truncate">{referral.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-muted-foreground">
              Level <span className="font-bold text-primary">{referral.level}</span>
            </span>
            <span className="text-xs text-border">•</span>
            <span className="text-xs text-muted-foreground">
              {new Date(referral.joinDate).toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          {referral.location && (
            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              {referral.location}
            </div>
          )}
        </div>

        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${config.badge} flex-shrink-0`}>
          <StatusIcon className={`w-3.5 h-3.5 ${config.color}`} />
          <span className={`text-xs font-semibold ${config.color}`}>{config.label}</span>
        </div>
      </div>

      {(referral.earnings || referral.members) && (
        <div className="flex items-center gap-4 pt-3 border-t border-border">
          {referral.earnings !== undefined && (
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-semibold text-foreground">
                ₹{referral.earnings.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </span>
            </div>
          )}
          {referral.members !== undefined && (
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-semibold text-foreground">{referral.members}</span>
              <span className="text-muted-foreground">members</span>
            </div>
          )}
        </div>
      )}
    </motion.div>
  )
}
