"use client"

import { motion } from "framer-motion"
import { Users } from "lucide-react"

interface NodeData {
  id: string
  name: string
  level: number
  joinDate: string
  earnings: number
  children: string[]
}

interface TreeNodeProps {
  node: NodeData
}

export default function TreeNode({ node }: TreeNodeProps) {
  const isRoot = node.level === 0

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`p-3 rounded-xl border-2 text-center min-w-fit ${
        isRoot ? "border-blue-600 bg-blue-50 shadow-lg" : "border-purple-400 bg-purple-50"
      }`}
    >
      <div className="flex items-center justify-center gap-2 mb-1">
        <Users className={`w-4 h-4 ${isRoot ? "text-blue-600" : "text-purple-600"}`} />
        <p className={`font-bold text-sm ${isRoot ? "text-blue-900" : "text-purple-900"}`}>{node.name}</p>
      </div>

      <p className="text-xs text-gray-600 mb-1">Level {node.level}</p>
      <p className="text-xs text-gray-500 mb-1">
        Joined:{" "}
        {new Date(node.joinDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" })}
      </p>
      <p className={`text-xs font-semibold ${isRoot ? "text-blue-600" : "text-purple-600"}`}>
        ${node.earnings.toFixed(2)}
      </p>
    </motion.div>
  )
}
