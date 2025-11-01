"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockChartData, mockMembersData } from "@/lib/mock-data"

export default function ReportsPage() {
  const router = useRouter()

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    }
  }, [router])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const COLORS = ["#3b82f6", "#9333ea", "#10b981", "#f59e0b"]

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-gray-50">
        <PageHeader title="Reports & Analytics" />

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="p-4 space-y-6">
          <motion.div variants={itemVariants} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Earnings</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="earnings"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Members by Level</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockMembersData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="level" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="members" fill="#9333ea" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Network Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={mockMembersData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ level, members }) => `${level}: ${members}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="members"
                >
                  {mockMembersData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-gray-200 text-center">
              <p className="text-sm text-gray-600 mb-2">Total Commission</p>
              <p className="text-2xl font-bold text-blue-600">$15,250</p>
              <p className="text-xs text-green-600 mt-2">+12.5% this month</p>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-gray-200 text-center">
              <p className="text-sm text-gray-600 mb-2">Active Members</p>
              <p className="text-2xl font-bold text-purple-600">156</p>
              <p className="text-xs text-green-600 mt-2">+8 this week</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </LayoutWrapper>
  )
}
