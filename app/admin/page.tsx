"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import AdminDashboard from "@/components/admin-dashboard"

export default function AdminPage() {
  const router = useRouter()
  const [adminUser, setAdminUser] = useState<string | null>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  useEffect(() => {
    const savedAdminUser = localStorage.getItem("mlm_admin")
    if (savedAdminUser) {
      setAdminUser(savedAdminUser)
    }
  }, [])

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === "admin@mlm.com" && password === "admin123") {
      localStorage.setItem("mlm_admin", email)
      setAdminUser(email)
    } else {
      alert("Invalid credentials. Try admin@mlm.com / admin123")
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("mlm_admin")
    setAdminUser(null)
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-white rounded-2xl p-8 shadow-2xl"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Admin Portal</h1>
          <p className="text-gray-600 text-sm text-center mb-6">MLM Network Management</p>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <Input
                type="email"
                placeholder="admin@mlm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
            >
              Login
            </Button>
          </form>

          <p className="text-xs text-gray-500 text-center mt-6">Demo Credentials: admin@mlm.com / admin123</p>
        </motion.div>
      </div>
    )
  }

  return <AdminDashboard onLogout={handleLogout} adminUser={adminUser} />
}
