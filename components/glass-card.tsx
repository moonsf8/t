"use client"

import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  className?: string
  interactive?: boolean
  variant?: "default" | "strong" | "subtle"
}

export function GlassCard({
  children,
  className,
  interactive = false,
  variant = "default",
  ...props
}: GlassCardProps) {
  const variantClass =
    variant === "strong"
      ? "glass-strong"
      : variant === "subtle"
        ? "glass"
        : "glass glass-highlight"

  return (
    <motion.div
      className={cn(
        variantClass,
        "rounded-xl overflow-hidden",
        interactive && "cursor-pointer",
        className
      )}
      whileHover={interactive ? { scale: 1.02, y: -2 } : undefined}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
