"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { GlassSidebar, type NavSection } from "@/components/glass-sidebar"
import { FloatingTabBar } from "@/components/floating-tab-bar"
import { MetricWidget } from "@/components/metric-widget"
import { ProjectList } from "@/components/project-list"
import { ProjectDetail } from "@/components/project-detail"
import { ActivityFeed } from "@/components/activity-feed"
import { TeamGrid } from "@/components/team-grid"
import { AnalyticsView } from "@/components/analytics-view"
import { RevenueChart, DeploymentsChart } from "@/components/chart-widget"
import { GlassCard } from "@/components/glass-card"
import { metrics, projects, teamMembers, recentActivity } from "@/lib/data"
import { Bell, Moon, Sun, Monitor, Shield, Globe, Key, LayoutDashboard } from "lucide-react"

function DashboardView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div>
        <h2 className="text-xl font-bold tracking-tight text-foreground mb-1">Dashboard</h2>
        <p className="text-sm text-muted-foreground">Welcome back, Alex. Here is your overview.</p>
      </div>

      {/* Metric widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics.map((metric, i) => (
          <MetricWidget key={metric.label} metric={metric} index={i} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart />
        <DeploymentsChart />
      </div>

      {/* Activity */}
      <ActivityFeed activities={recentActivity} />
    </motion.div>
  )
}

function ProjectsView() {
  const [selectedId, setSelectedId] = useState<string | null>(projects[0].id)
  const selectedProject = projects.find((p) => p.id === selectedId) ?? null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div>
        <h2 className="text-xl font-bold tracking-tight text-foreground mb-1">Projects</h2>
        <p className="text-sm text-muted-foreground">{projects.length} projects across your organization</p>
      </div>

      {/* Split view: list + detail */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="lg:w-[340px] shrink-0">
          <ProjectList
            projects={projects}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
        <div className="flex-1 min-w-0">
          <ProjectDetail project={selectedProject} />
        </div>
      </div>
    </motion.div>
  )
}

function TeamView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div>
        <h2 className="text-xl font-bold tracking-tight text-foreground mb-1">Team</h2>
        <p className="text-sm text-muted-foreground">{teamMembers.length} members across departments</p>
      </div>
      <TeamGrid members={teamMembers} />
    </motion.div>
  )
}

function SettingsView() {
  const settingsSections = [
    {
      title: "Appearance",
      icon: Moon,
      items: [
        { label: "Theme", description: "Choose your preferred color scheme", icon: Sun },
        { label: "Display", description: "Configure display density and layout", icon: Monitor },
      ],
    },
    {
      title: "Security",
      icon: Shield,
      items: [
        { label: "Two-Factor Auth", description: "Add an extra layer of security", icon: Key },
        { label: "Active Sessions", description: "Manage your signed-in devices", icon: Globe },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      items: [
        { label: "Push Notifications", description: "Configure alert preferences", icon: Bell },
      ],
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div>
        <h2 className="text-xl font-bold tracking-tight text-foreground mb-1">Settings</h2>
        <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
      </div>
      <div className="space-y-4">
        {settingsSections.map((section, si) => (
          <motion.div
            key={section.title}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: si * 0.1 }}
          >
            <GlassCard variant="strong" className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <section.icon className="h-4 w-4 text-[hsl(var(--primary))]" />
                <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
              </div>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <GlassCard
                    key={item.label}
                    interactive
                    variant="subtle"
                    className="flex items-center gap-3 p-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[hsl(var(--primary))]/10">
                      <item.icon className="h-4 w-4 text-[hsl(var(--primary))]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <div className="h-5 w-9 rounded-full bg-muted relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-muted-foreground/50 transition-all" />
                    </div>
                  </GlassCard>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<NavSection>("dashboard")

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardView />
      case "projects":
        return <ProjectsView />
      case "team":
        return <TeamView />
      case "analytics":
        return <AnalyticsView />
      case "settings":
        return <SettingsView />
      default:
        return <DashboardView />
    }
  }

  return (
    <div className="mesh-gradient min-h-screen">
      <div className="flex h-screen p-3 gap-3">
        {/* Desktop sidebar */}
        <div className="hidden md:flex shrink-0">
          <GlassSidebar
            activeSection={activeSection}
            onSectionChange={setActiveSection}
          />
        </div>

        {/* Main content */}
        <main className="flex-1 min-w-0 overflow-y-auto rounded-2xl pb-20 md:pb-4">
          {/* Top bar */}
          <motion.header
            className="glass-strong sticky top-0 z-20 flex items-center justify-between rounded-xl px-5 py-3 mb-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex items-center gap-2">
              <div className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
                <LayoutDashboard className="h-4 w-4" />
              </div>
              <div>
                <h1 className="text-sm font-semibold text-foreground capitalize">{activeSection}</h1>
                <p className="text-[10px] text-muted-foreground hidden sm:block">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                className="glass flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
              </motion.button>
              <motion.button
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] text-[hsl(var(--primary-foreground))] text-xs font-bold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="User profile"
              >
                AK
              </motion.button>
            </div>
          </motion.header>

          {/* Content area */}
          <div className="px-1">
            <AnimatePresence mode="wait">
              {renderSection()}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Mobile floating tab bar */}
      <FloatingTabBar active={activeSection} onChange={setActiveSection} />
    </div>
  )
}
