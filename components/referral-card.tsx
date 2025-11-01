"use client"

import { motion } from "framer-motion"
import { Copy, Share2, CheckCircle2 } from "lucide-react"
import { useState } from "react"

interface ReferralCardProps {
  link: string
  code: string
  onCopyLink: () => void
  onCopyCode: () => void
}

export default function ReferralCard({ link, code, onCopyLink, onCopyCode }: ReferralCardProps) {
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  const handleCopyLink = () => {
    onCopyLink()
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const handleCopyCode = () => {
    onCopyCode()
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-2xl p-6 space-y-5 border border-blue-400/30 shadow-lg"
    >
      <div>
        <h3 className="text-lg font-bold mb-1">Share Your Network</h3>
        <p className="text-sm opacity-90">Grow your team and earn more commissions</p>
      </div>

      <div className="space-y-3">
        {/* Referral Link */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <p className="text-xs font-semibold opacity-75 mb-2 uppercase tracking-wide">Your Referral Link</p>
          <div className="flex items-center gap-2">
            <p className="text-xs font-mono opacity-90 break-all flex-1">{link.substring(0, 28)}...</p>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleCopyLink}
              className={`p-2 rounded transition-all ${copiedLink ? "bg-green-500/30" : "hover:bg-white/20"}`}
              aria-label="Copy referral link"
            >
              {copiedLink ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>

        {/* Referral Code */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <p className="text-xs font-semibold opacity-75 mb-2 uppercase tracking-wide">Your Referral Code</p>
          <div className="flex items-center gap-3">
            <p className="text-2xl font-bold font-mono tracking-wider">{code}</p>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleCopyCode}
              className={`p-2 rounded transition-all ${copiedCode ? "bg-green-500/30" : "hover:bg-white/20"}`}
              aria-label="Copy referral code"
            >
              {copiedCode ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-white text-blue-600 hover:bg-slate-50 rounded-lg py-3 flex items-center justify-center gap-2 font-bold transition-all shadow-md"
      >
        <Share2 className="w-5 h-5" />
        Share with Others
      </motion.button>
    </motion.div>
  )
}
