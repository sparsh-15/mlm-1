"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import BottomNav from "./bottom-nav"

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const showNav = !["/login", "/admin", "/payment"].some((path) => pathname.startsWith(path)) && pathname !== "/"

  return (
    <div className="min-h-screen bg-gray-50">
      {children}
      {showNav && <BottomNav />}
    </div>
  )
}
