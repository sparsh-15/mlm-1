"use client"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

interface DashboardHeaderProps {
  user: any
}

export default function DashboardHeader({ user }: DashboardHeaderProps) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("mlm_user")
    router.push("/")
  }

  return (
    <div className="sticky top-0 bg-card border-b border-border px-4 py-4 flex items-center justify-between max-w-[430px] mx-auto z-10">
      <div className="flex items-center gap-3">
        <img src={user.avatar || "/placeholder.svg"} alt={user.username} className="w-10 h-10 rounded-full bg-muted" />
        <div>
          <p className="text-sm font-semibold text-foreground">Welcome</p>
          <p className="text-xs text-muted-foreground capitalize">{user.username}</p>
        </div>
      </div>
      <button onClick={handleLogout} className="p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Logout">
        <LogOut className="w-5 h-5 text-foreground" />
      </button>
    </div>
  )
}
