"use client"

import { motion } from "framer-motion"
import {
  GitCommit,
  Eye,
  Rocket,
  MessageCircle,
} from "lucide-react"
import { GlassCard } from "./glass-card"
import type { Activity } from "@/lib/data"

const typeConfig = {
  commit: { icon: GitCommit, color: "text-[hsl(var(--primary))]", bg: "bg-[hsl(var(--primary))]/15" },
  review: { icon: Eye, color: "text-[hsl(var(--chart-3))]", bg: "bg-[hsl(var(--chart-3))]/15" },
  deploy: { icon: Rocket, color: "text-[hsl(var(--accent))]", bg: "bg-[hsl(var(--accent))]/15" },
  comment: { icon: MessageCircle, color: "text-[hsl(var(--chart-4))]", bg: "bg-[hsl(var(--chart-4))]/15" },
}

export function ActivityFeed({ activities }: { activities: Activity[] }) {
  return (
    <GlassCard variant="strong" className="p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-tight">
        Recent Activity
      </h3>
      <div className="space-y-1">
        {activities.map((activity, i) => {
          const config = typeConfig[activity.type]
          const Icon = config.icon

          return (
            <motion.div
              key={activity.id}
              className="flex items-center gap-3 py-2.5 rounded-lg px-2 hover:bg-[hsl(var(--muted))]/50 transition-colors cursor-pointer"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.04, type: "spring", stiffness: 300, damping: 30 }}
              whileHover={{ x: 4 }}
              style={{ minHeight: 44 }}
              role="listitem"
            >
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
                <Icon className={`h-4 w-4 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">{activity.user}</span>{" "}
                  <span className="text-muted-foreground">{activity.action}</span>{" "}
                  <span className="font-medium">{activity.target}</span>
                </p>
              </div>
              <span className="text-[10px] text-muted-foreground shrink-0 whitespace-nowrap">
                {activity.timestamp}
              </span>
            </motion.div>
          )
        })}
      </div>
    </GlassCard>
  )
}
