"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Wallet, Users, BarChart3, User } from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/network", label: "My Network", icon: Users },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/referrals", label: "Referrals", icon: BarChart3 },
  { href: "/profile", label: "Profile", icon: User },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border flex justify-around max-w-[430px] mx-auto w-full">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex-1 flex flex-col items-center justify-center py-3 text-xs font-semibold transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="w-6 h-6 mb-1" />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
