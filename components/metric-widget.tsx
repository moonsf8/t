"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"
import { GlassCard } from "./glass-card"
import type { MetricData } from "@/lib/data"

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 100
  const height = 32
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width
      const y = height - ((v - min) / range) * height
      return `${x},${y}`
    })
    .join(" ")

  const areaPoints = `0,${height} ${points} ${width},${height}`

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-8"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon fill={`url(#grad-${color})`} points={areaPoints} />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}

export function MetricWidget({ metric, index }: { metric: MetricData; index: number }) {
  const isPositive = metric.change >= 0
  const colors = [
    "hsl(211, 100%, 50%)",
    "hsl(171, 77%, 44%)",
    "hsl(38, 92%, 50%)",
    "hsl(280, 65%, 60%)",
  ]
  const color = colors[index % colors.length]

  return (
    <GlassCard
      interactive
      className="p-5"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.08, type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {metric.label}
        </p>
        <div
          className={`flex items-center gap-0.5 capsule px-2 py-0.5 text-xs font-semibold ${
            isPositive
              ? "bg-[hsl(var(--accent))]/15 text-[hsl(var(--accent))]"
              : "bg-[hsl(var(--destructive))]/15 text-[hsl(var(--destructive))]"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {Math.abs(metric.change)}%
        </div>
      </div>
      <p className="text-2xl font-bold tracking-tight text-foreground mb-3">
        {metric.value}
      </p>
      <MiniSparkline data={metric.trend} color={color} />
    </GlassCard>
  )
}
