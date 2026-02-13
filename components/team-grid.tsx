"use client"

import { motion } from "framer-motion"
import { Mail, FolderKanban } from "lucide-react"
import { GlassCard } from "./glass-card"
import type { TeamMember } from "@/lib/data"

const statusColors = {
  online: "bg-[hsl(var(--accent))]",
  offline: "bg-muted-foreground/40",
  away: "bg-[hsl(var(--chart-3))]",
}

export function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {members.map((member, i) => (
        <motion.div
          key={member.id}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 30 }}
        >
          <GlassCard interactive className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] text-[hsl(var(--primary-foreground))] text-sm font-bold">
                  {member.avatar}
                </div>
                <div className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[hsl(var(--background))] ${statusColors[member.status]}`} />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-foreground truncate">{member.name}</h4>
                <p className="text-xs text-muted-foreground truncate">{member.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <FolderKanban className="h-3 w-3" />
                <span>{member.projectCount} projects</span>
              </div>
              <div className="flex items-center gap-1">
                <Mail className="h-3 w-3" />
                <span className="truncate">{member.department}</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  )
}
