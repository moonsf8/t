"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  Clock,
  CheckCircle2,
  PauseCircle,
  AlertCircle,
  ChevronRight,
} from "lucide-react"
import { GlassCard } from "./glass-card"
import type { Project } from "@/lib/data"

const statusConfig = {
  active: { icon: Clock, color: "text-[hsl(var(--primary))]", bg: "bg-[hsl(var(--primary))]/15", label: "Active" },
  completed: { icon: CheckCircle2, color: "text-[hsl(var(--accent))]", bg: "bg-[hsl(var(--accent))]/15", label: "Completed" },
  paused: { icon: PauseCircle, color: "text-[hsl(var(--chart-3))]", bg: "bg-[hsl(var(--chart-3))]/15", label: "Paused" },
  archived: { icon: AlertCircle, color: "text-muted-foreground", bg: "bg-muted", label: "Archived" },
}

interface ProjectListProps {
  projects: Project[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function ProjectList({ projects, selectedId, onSelect }: ProjectListProps) {
  return (
    <div className="space-y-2">
      <AnimatePresence>
        {projects.map((project, i) => {
          const status = statusConfig[project.status]
          const StatusIcon = status.icon
          const isSelected = selectedId === project.id

          return (
            <motion.div
              key={project.id}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 30 }}
            >
              <GlassCard
                interactive
                variant={isSelected ? "strong" : "subtle"}
                className={`p-4 ${isSelected ? "ring-1 ring-[hsl(var(--primary))]/30" : ""}`}
                onClick={() => onSelect(project.id)}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${status.bg}`}>
                    <StatusIcon className={`h-5 w-5 ${status.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-foreground truncate">
                        {project.name}
                      </h3>
                      <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isSelected ? "text-[hsl(var(--primary))] rotate-90" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`capsule px-2 py-0.5 text-[10px] font-semibold ${status.bg} ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{project.category}</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-muted-foreground font-medium">Progress</span>
                    <span className="text-[10px] text-foreground font-semibold">{project.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-[hsl(var(--primary))]"
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ delay: i * 0.05 + 0.2, duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
