"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { LogOut, Settings } from "lucide-react"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockUser } from "@/lib/mock-data"

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState(mockUser)

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    } else {
      const parsedUser = JSON.parse(savedUser)
      setUser({ ...mockUser, ...parsedUser })
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("mlm_user")
    router.push("/")
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-gray-50">
        <PageHeader title="Profile" />

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="p-4 space-y-6">
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white text-center"
          >
            <img
              src={user.avatar || "/placeholder.svg"}
              alt={user.username}
              className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white"
            />
            <h1 className="text-2xl font-bold mb-1 capitalize">{user.username}</h1>
            <p className="text-sm opacity-90">{user.email}</p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h2 className="text-lg font-bold text-gray-900">Account Information</h2>
            <div className="bg-white rounded-lg p-4 border border-gray-200 space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Member ID</p>
                <p className="font-semibold text-gray-900">{user.id}</p>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="font-semibold text-gray-900">{user.email}</p>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <p className="text-sm text-gray-600 mb-1">Join Date</p>
                <p className="font-semibold text-gray-900">January 15, 2023</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h2 className="text-lg font-bold text-gray-900">Quick Stats</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
                <p className="text-sm text-gray-600 mb-2">Total Earnings</p>
                <p className="text-xl font-bold text-blue-600">
                  ${user.totalEarnings.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
                <p className="text-sm text-gray-600 mb-2">Direct Referrals</p>
                <p className="text-xl font-bold text-purple-600">{user.directReferrals}</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h2 className="text-lg font-bold text-gray-900">Settings</h2>
            <div className="space-y-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="w-full bg-white rounded-lg p-4 border border-gray-200 flex items-center gap-3 hover:border-gray-300 transition-colors text-left"
              >
                <Settings className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900">Account Settings</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={handleLogout}
                className="w-full bg-white rounded-lg p-4 border border-red-200 flex items-center gap-3 hover:bg-red-50 transition-colors text-left"
              >
                <LogOut className="w-5 h-5 text-red-600" />
                <span className="font-medium text-red-600">Logout</span>
              </motion.button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="text-center text-xs text-gray-500">
            <p>MLM Network v1.0</p>
            <p>Powered by Loagma CRM</p>
          </motion.div>
        </motion.div>
      </div>
    </LayoutWrapper>
  )
}
