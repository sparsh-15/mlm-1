"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import ReferralCard from "@/components/referral-card"
import ReferralList from "@/components/referral-list"
import { mockReferrals } from "@/lib/mock-data"

export default function ReferralsPage() {
  const router = useRouter()
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    }
  }, [router])

  const referralLink = `https://netgrow.in/join?ref=${Math.random().toString(36).substr(2, 9).toUpperCase()}`
  const referralCode = `NG${Math.random().toString(36).substr(2, 9).toUpperCase()}`

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink)
    setToastMessage("Referral link copied! ✓")
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode)
    setToastMessage("Referral code copied! ✓")
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const filteredReferrals = mockReferrals.filter((ref) => ref.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const activeCount = mockReferrals.filter((r) => r.status === "active").length
  const totalEarnings = mockReferrals.reduce((sum, r) => sum + (r.earnings || 0), 0)

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="Referrals" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-4 space-y-6"
        >
          <ReferralCard
            link={referralLink}
            code={referralCode}
            onCopyLink={handleCopyLink}
            onCopyCode={handleCopyCode}
          />

          <div className="bg-card rounded-xl p-4 border border-border grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Active Referrals</p>
              <p className="text-2xl font-bold text-foreground">{activeCount}</p>
              <p className="text-xs text-muted-foreground mt-1">out of {mockReferrals.length}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Referral Earnings</p>
              <p className="text-2xl font-bold text-emerald-600">₹{(totalEarnings / 100000).toFixed(1)}L</p>
              <p className="text-xs text-muted-foreground mt-1">from all referrals</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-base font-bold text-foreground mb-3">Your Network ({filteredReferrals.length})</h2>
              <input
                type="text"
                placeholder="Search referrals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <ReferralList referrals={filteredReferrals} />
          </div>
        </motion.div>

        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-32 left-4 right-4 bg-emerald-600 text-white py-3 px-4 rounded-lg text-center font-medium max-w-[410px] shadow-lg"
          >
            {toastMessage}
          </motion.div>
        )}
      </div>
    </LayoutWrapper>
  )
}
