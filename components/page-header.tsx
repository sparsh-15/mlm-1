"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface PageHeaderProps {
  title: string
}

export default function PageHeader({ title }: PageHeaderProps) {
  const router = useRouter()

  return (
    <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-3 max-w-[430px] mx-auto z-10">
      <button
        onClick={() => router.back()}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5 text-gray-600" />
      </button>
      <h1 className="text-lg font-bold text-gray-900">{title}</h1>
    </div>
  )
}
