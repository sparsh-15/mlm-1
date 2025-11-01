"use client"

import type React from "react"

import { motion } from "framer-motion"
import TreeNode from "./tree-node"

interface NodeData {
  id: string
  name: string
  level: number
  joinDate: string
  earnings: number
  children: string[]
}

interface NetworkTreeProps {
  data: NodeData[]
}

export default function NetworkTree({ data }: NetworkTreeProps) {
  const nodeMap = new Map(data.map((node) => [node.id, node]))
  const rootNode = nodeMap.get("1")

  if (!rootNode) return null

  const renderTree = (nodeId: string, depth = 0): React.ReactNode => {
    const node = nodeMap.get(nodeId)
    if (!node) return null

    return (
      <motion.div
        key={node.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: depth * 0.1 }}
        className="flex flex-col items-center"
      >
        <TreeNode node={node} />

        {node.children && node.children.length > 0 && (
          <div className="relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-4 bg-gray-300"></div>

            <div className="flex gap-8 mt-8">
              {node.children.map((childId) => (
                <div key={childId} className="relative">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-4 bg-gray-300"></div>
                  {renderTree(childId, depth + 1)}
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    )
  }

  return <div className="flex justify-center py-8 min-w-max">{renderTree("1")}</div>
}
