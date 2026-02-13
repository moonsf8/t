"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"
import { RevenueChart, DeploymentsChart } from "./chart-widget"
import { projects } from "@/lib/data"

function CategoryBreakdown() {
  const categories = projects.reduce<Record<string, { count: number; budget: number }>>((acc, p) => {
    if (!acc[p.category]) acc[p.category] = { count: 0, budget: 0 }
    acc[p.category].count++
    acc[p.category].budget += p.budget
    return acc
  }, {})

  const totalBudget = Object.values(categories).reduce((sum, c) => sum + c.budget, 0)
  const colors = [
    "bg-[hsl(var(--primary))]",
    "bg-[hsl(var(--accent))]",
    "bg-[hsl(var(--chart-3))]",
    "bg-[hsl(var(--chart-4))]",
    "bg-[hsl(var(--chart-5))]",
  ]

  return (
    <GlassCard variant="strong" className="p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-tight">
        Budget by Category
      </h3>
      <div className="flex h-3 rounded-full overflow-hidden mb-4 gap-0.5">
        {Object.entries(categories).map(([name, data], i) => (
          <motion.div
            key={name}
            className={`${colors[i % colors.length]} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${(data.budget / totalBudget) * 100}%` }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          />
        ))}
      </div>
      <div className="space-y-2">
        {Object.entries(categories).map(([name, data], i) => (
          <div key={name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className={`h-2.5 w-2.5 rounded-full ${colors[i % colors.length]}`} />
              <span className="text-foreground font-medium">{name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground">{data.count} projects</span>
              <span className="text-foreground font-semibold">${(data.budget / 1000).toFixed(0)}K</span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}

export function AnalyticsView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div>
        <h2 className="text-xl font-bold tracking-tight text-foreground mb-1">Analytics</h2>
        <p className="text-sm text-muted-foreground">Performance metrics and trends</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart />
        <DeploymentsChart />
      </div>
      <CategoryBreakdown />
    </motion.div>
  )
}
