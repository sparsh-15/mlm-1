"use client"

import { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import LayoutWrapper from "@/components/layout-wrapper"
import PageHeader from "@/components/page-header"
import NetworkTree from "@/components/network-tree"
import { mockGeometryData } from "@/lib/mock-data"

export default function GenealogyPage() {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("mlm_user")
    if (!savedUser) {
      router.push("/")
    }
  }, [router])

  return (
    <LayoutWrapper>
      <div className="min-h-screen pb-24 max-w-[430px] mx-auto bg-white">
        <PageHeader title="Genealogy Tree" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          ref={containerRef}
          className="p-4 pb-8"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-sm text-blue-800">
            Scroll horizontally to explore your network tree
          </div>

          <div className="overflow-x-auto pb-4 -mx-4 px-4 flex justify-center">
            <NetworkTree data={mockGeometryData} />
          </div>
        </motion.div>
      </div>
    </LayoutWrapper>
  )
}
