"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
  Bell,
  Search,
  ChevronRight,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

type NavSection = "dashboard" | "projects" | "team" | "analytics" | "settings"

interface SidebarProps {
  activeSection: NavSection
  onSectionChange: (section: NavSection) => void
  collapsed?: boolean
}

interface NavItem {
  id: NavSection
  label: string
  icon: LucideIcon
  badge?: number
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban, badge: 6 },
  { id: "team", label: "Team", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
]

export function GlassSidebar({ activeSection, onSectionChange, collapsed = false }: SidebarProps) {
  return (
    <motion.aside
      className={cn(
        "glass-strong flex flex-col rounded-2xl overflow-hidden relative z-10",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Header / Brand */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
          <LayoutDashboard className="h-5 w-5" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden"
            >
              <h1 className="text-base font-semibold tracking-tight text-foreground whitespace-nowrap">
                Liquid Glass
              </h1>
              <p className="text-xs text-muted-foreground whitespace-nowrap">
                Analytics Hub
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Search */}
      {!collapsed && (
        <motion.div
          className="px-4 pb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="glass flex items-center gap-2 rounded-lg px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-sm text-muted-foreground">Search...</span>
            <kbd className="ml-auto hidden md:inline-flex h-5 items-center gap-0.5 rounded-md border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              {"K"}
            </kbd>
          </div>
        </motion.div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1" role="navigation" aria-label="Main navigation">
        {navItems.map((item, i) => {
          const isActive = activeSection === item.id
          return (
            <motion.button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors relative",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2",
                isActive
                  ? "text-[hsl(var(--primary))]"
                  : "text-muted-foreground hover:text-foreground"
              )}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 30 }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              role="menuitem"
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 glass rounded-lg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className="h-5 w-5 shrink-0 relative z-10" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    className="relative z-10 whitespace-nowrap"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!collapsed && item.badge && (
                <span className="ml-auto relative z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] text-[10px] font-semibold px-1.5">
                  {item.badge}
                </span>
              )}
              {!collapsed && isActive && (
                <ChevronRight className="ml-auto h-4 w-4 relative z-10 text-[hsl(var(--primary))]" />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-3 pb-4 pt-2 space-y-2">
        {!collapsed && (
          <motion.div
            className="glass rounded-xl p-4"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Bell className="h-4 w-4 text-[hsl(var(--accent))]" />
              <span className="text-xs font-semibold text-foreground">3 Notifications</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              2 deployments completed, 1 review pending.
            </p>
          </motion.div>
        )}

        {/* User */}
        <motion.button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-[hsl(var(--muted))] transition-colors"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.97 }}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] text-[hsl(var(--primary-foreground))] text-xs font-semibold">
            AK
          </div>
          {!collapsed && (
            <div className="text-left overflow-hidden">
              <p className="text-sm font-medium text-foreground truncate">Alex Kim</p>
              <p className="text-xs text-muted-foreground truncate">Lead Engineer</p>
            </div>
          )}
        </motion.button>
      </div>
    </motion.aside>
  )
}

export type { NavSection }
