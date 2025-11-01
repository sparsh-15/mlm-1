"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import SplashScreen from "@/components/splash-screen"
import LoginPage from "@/components/login-page"

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (savedUser) {
      setIsLoggedIn(true)
      router.push("/dashboard")
    }
  }, [router])

  if (showSplash) {
    return <SplashScreen />
  }

  if (isLoggedIn) {
    return null
  }

  return <LoginPage onLoginSuccess={() => router.push("/dashboard")} />
}
