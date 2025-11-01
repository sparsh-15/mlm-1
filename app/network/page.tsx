"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import { mockGeometryData } from "@/lib/mock-data"
import CollapsibleNetworkTree from "@/components/collapsible-network-tree"

export default function NetworkPage() {
  const router = useRouter()

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    }
  }, [router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-background">
        <PageHeader title="My Network" />

        <div className="p-4 pb-8">
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-foreground font-medium">
              <span className="font-semibold">📊 Network Overview</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Click to expand/collapse network levels. Your complete downline structure is shown below.
            </p>
          </div>

          {/* Network Tree */}
          <CollapsibleNetworkTree data={mockGeometryData} />
        </div>
      </div>
    </LayoutWrapper>
  )
}
