"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  Calendar,
  DollarSign,
  Users,
  Target,
  Clock,
  CheckCircle2,
  PauseCircle,
} from "lucide-react"
import { GlassCard } from "./glass-card"
import type { Project } from "@/lib/data"

const statusConfig = {
  active: { icon: Clock, color: "text-[hsl(var(--primary))]", bg: "bg-[hsl(var(--primary))]/15", label: "Active" },
  completed: { icon: CheckCircle2, color: "text-[hsl(var(--accent))]", bg: "bg-[hsl(var(--accent))]/15", label: "Completed" },
  paused: { icon: PauseCircle, color: "text-[hsl(var(--chart-3))]", bg: "bg-[hsl(var(--chart-3))]/15", label: "Paused" },
  archived: { icon: Clock, color: "text-muted-foreground", bg: "bg-muted", label: "Archived" },
}

export function ProjectDetail({ project }: { project: Project | null }) {
  if (!project) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <Target className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Select a project to view details</p>
        </motion.div>
      </div>
    )
  }

  const status = statusConfig[project.status]
  const StatusIcon = status.icon
  const budgetPercent = Math.round((project.spent / project.budget) * 100)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.id}
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="space-y-4"
      >
        {/* Header */}
        <GlassCard variant="strong" className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground mb-1">
                {project.name}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>
            <div className={`flex items-center gap-1.5 capsule px-3 py-1 ${status.bg}`}>
              <StatusIcon className={`h-3.5 w-3.5 ${status.color}`} />
              <span className={`text-xs font-semibold ${status.color}`}>{status.label}</span>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground">Overall Progress</span>
              <span className="text-sm font-bold text-foreground">{project.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))]"
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        </GlassCard>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <GlassCard className="p-4" interactive>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--primary))]/15">
                <DollarSign className="h-4 w-4 text-[hsl(var(--primary))]" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Budget</span>
            </div>
            <p className="text-lg font-bold text-foreground">${(project.budget / 1000).toFixed(0)}K</p>
            <div className="mt-2">
              <div className="h-1 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${budgetPercent > 90 ? "bg-[hsl(var(--destructive))]" : "bg-[hsl(var(--primary))]"}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${budgetPercent}%` }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">${(project.spent / 1000).toFixed(0)}K spent ({budgetPercent}%)</p>
            </div>
          </GlassCard>

          <GlassCard className="p-4" interactive>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--accent))]/15">
                <Users className="h-4 w-4 text-[hsl(var(--accent))]" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Team</span>
            </div>
            <p className="text-lg font-bold text-foreground">{project.team.length}</p>
            <div className="flex -space-x-2 mt-2">
              {project.team.map((member) => (
                <div
                  key={member}
                  className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[hsl(var(--background))] bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] text-[8px] text-[hsl(var(--primary-foreground))] font-bold"
                  title={member}
                >
                  {member.split(" ").map((n) => n[0]).join("")}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-4" interactive>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--chart-3))]/15">
                <Calendar className="h-4 w-4 text-[hsl(var(--chart-3))]" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Timeline</span>
            </div>
            <p className="text-xs font-semibold text-foreground">
              {new Date(project.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </p>
            <p className="text-[10px] text-muted-foreground">
              to {new Date(project.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </p>
          </GlassCard>

          <GlassCard className="p-4" interactive>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--chart-4))]/15">
                <Target className="h-4 w-4 text-[hsl(var(--chart-4))]" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Category</span>
            </div>
            <p className="text-sm font-semibold text-foreground">{project.category}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {project.status === "completed" ? "Delivered" : "In Progress"}
            </p>
          </GlassCard>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
