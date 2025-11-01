"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaymentConfirmationProps {
  method: string
  onClose: () => void
}

const methodNames: Record<string, string> = {
  upi: "UPI",
  paytm: "Paytm",
  razorpay: "Razorpay",
}

export default function PaymentConfirmation({ method, onClose }: PaymentConfirmationProps) {
  const [step, setStep] = useState<"confirm" | "processing" | "success">("confirm")
  const [amount, setAmount] = useState("500")

  const handleProcessPayment = () => {
    setStep("processing")
    setTimeout(() => {
      setStep("success")
    }, 2000)
  }

  const handleDone = () => {
    onClose()
  }

  if (step === "confirm") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 border border-gray-200 space-y-4"
      >
        <h3 className="text-lg font-bold text-gray-900">Confirm Payment</h3>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
            <div className="flex items-center">
              <span className="text-gray-600 font-semibold">$</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="flex-1 ml-2 px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Payment Method</span>
              <span className="font-semibold text-gray-900">{methodNames[method]}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
              <span className="text-gray-600">Processing Fee</span>
              <span className="font-semibold text-gray-900">Free</span>
            </div>
            <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
              <span className="font-bold text-gray-900">Total Amount</span>
              <span className="font-bold text-blue-600">${amount}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={onClose} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900">
            Cancel
          </Button>
          <Button onClick={handleProcessPayment} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
            Pay ${amount}
          </Button>
        </div>
      </motion.div>
    )
  }

  if (step === "processing") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-8 border border-gray-200 text-center space-y-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto"
        />
        <p className="font-semibold text-gray-900">Processing Payment...</p>
        <p className="text-sm text-gray-600">Please wait while we verify your payment</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl p-8 border border-green-200 text-center space-y-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto"
      >
        <Check className="w-8 h-8 text-green-600" />
      </motion.div>
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Payment Successful</h3>
        <p className="text-sm text-gray-600">
          ${amount} has been added to your wallet using {methodNames[method]}
        </p>
      </div>
      <Button onClick={handleDone} className="w-full bg-green-600 hover:bg-green-700 text-white">
        Done
      </Button>
    </motion.div>
  )
}
