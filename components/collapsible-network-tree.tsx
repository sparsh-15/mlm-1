"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface GeometryNode {
  id: string
  name: string
  level: number
  joinDate: string
  earnings: number
  monthlyEarnings: number
  status: "active" | "pending" | "inactive"
  location: string
  children: string[]
}

interface Props {
  data: GeometryNode[]
}

export default function CollapsibleNetworkTree({ data }: Props) {
  const nodeMap = new Map(data.map((node) => [node.id, node]))
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(["1", "2", "3"]))

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes)
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId)
    } else {
      newExpanded.add(nodeId)
    }
    setExpandedNodes(newExpanded)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-50 text-emerald-700 border-emerald-200"
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200"
      case "inactive":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  const getLevelColor = (level: number) => {
    const colors = [
      "bg-primary text-white",
      "bg-secondary text-white",
      "bg-emerald-600 text-white",
      "bg-purple-600 text-white",
    ]
    return colors[Math.min(level, colors.length - 1)]
  }

  const renderNode = (nodeId: string, depth = 0) => {
    const node = nodeMap.get(nodeId)
    if (!node) return null

    const isExpanded = expandedNodes.has(nodeId)
    const hasChildren = node.children && node.children.length > 0

    return (
      <div key={nodeId} className="mb-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`flex items-center gap-2 p-3 rounded-lg border transition-all ${
            node.status === "active" ? "bg-white border-border hover:shadow-md" : "bg-gray-50 border-border opacity-75"
          }`}
        >
          {/* Expand/Collapse Button */}
          {hasChildren ? (
            <motion.button
              onClick={() => toggleNode(nodeId)}
              className="flex-shrink-0 p-1 hover:bg-gray-100 rounded"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-primary" />
              ) : (
                <ChevronRight className="w-4 h-4 text-primary" />
              )}
            </motion.button>
          ) : (
            <div className="w-6" />
          )}

          {/* Node Content */}
          <div className="flex-grow min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-foreground text-sm truncate">{node.name}</h4>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${getLevelColor(node.level)}`}>
                L{node.level + 1}
              </span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded border ${getStatusColor(node.status)}`}>
                {node.status.charAt(0).toUpperCase() + node.status.slice(1)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div>
                <span className="text-xs">📍 {node.location}</span>
              </div>
              <div className="text-right">
                <span className="font-semibold text-foreground">₹{node.monthlyEarnings.toLocaleString("en-IN")}</span>
                <span className="text-muted-foreground text-xs"> this month</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-1.5 text-xs text-muted-foreground">
              <span>📅 Joined {new Date(node.joinDate).toLocaleDateString("en-IN")}</span>
              <span className="font-semibold text-foreground">Total: ₹{node.earnings.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </motion.div>

        {/* Children */}
        <AnimatePresence>
          {isExpanded && hasChildren && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="ml-6 mt-2 border-l-2 border-border pl-0 space-y-2"
            >
              {node.children.map((childId) => renderNode(childId, depth + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <div className="space-y-1">
      {/* Root Node */}
      {renderNode("1")}

      {/* Summary Stats */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-foreground text-sm mb-3">Network Summary</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="text-xl font-bold text-primary">3</div>
            <div className="text-xs text-muted-foreground">Level 1</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-secondary">3</div>
            <div className="text-xs text-muted-foreground">Level 2</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-emerald-600">3</div>
            <div className="text-xs text-muted-foreground">Level 3+</div>
          </div>
        </div>
      </div>
    </div>
  )
}
