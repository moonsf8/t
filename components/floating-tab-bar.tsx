"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavSection } from "./glass-sidebar"

interface TabItem {
  id: NavSection
  label: string
  icon: LucideIcon
}

const tabs: TabItem[] = [
  { id: "dashboard", label: "Home", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "team", label: "Team", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
]

interface FloatingTabBarProps {
  active: NavSection
  onChange: (section: NavSection) => void
}

export function FloatingTabBar({ active, onChange }: FloatingTabBarProps) {
  return (
    <motion.nav
      className="fixed bottom-3 left-1/2 z-50 md:hidden"
      initial={{ y: 100, x: "-50%" }}
      animate={{ y: 0, x: "-50%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.3 }}
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="glass-strong flex items-center gap-1 rounded-2xl px-2 py-2 shadow-2xl">
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <motion.button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-xl px-3 py-1.5 min-w-[52px]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
                isActive ? "text-[hsl(var(--primary))]" : "text-muted-foreground"
              )}
              whileTap={{ scale: 0.9 }}
              role="tab"
              aria-selected={isActive}
              aria-label={tab.label}
            >
              {isActive && (
                <motion.div
                  layoutId="tab-active"
                  className="absolute inset-0 glass rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <tab.icon className="h-5 w-5 relative z-10" />
              <span className="text-[9px] font-medium mt-0.5 relative z-10">{tab.label}</span>
            </motion.button>
          )
        })}
      </div>
    </motion.nav>
  )
}
