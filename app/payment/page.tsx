"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import PaymentOptions from "@/components/payment-options"
import PaymentConfirmation from "@/components/payment-confirmation"

export default function PaymentPage() {
  const router = useRouter()
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    }
  }, [router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="Recharge Wallet" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-4 space-y-6"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-foreground font-semibold">💳 Select Payment Method</p>
            <p className="text-xs text-muted-foreground mt-1">Choose how you'd like to recharge your wallet</p>
          </div>

          {!showConfirmation ? (
            <PaymentOptions
              onSelect={(method) => {
                setSelectedMethod(method)
                setShowConfirmation(true)
              }}
            />
          ) : (
            <PaymentConfirmation
              method={selectedMethod || ""}
              onClose={() => {
                setShowConfirmation(false)
                setSelectedMethod(null)
              }}
            />
          )}
        </motion.div>
      </div>
    </LayoutWrapper>
  )
}
