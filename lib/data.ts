// Sample database structure for the dashboard
// Since no database schema was provided, we use a business analytics dataset

export interface Project {
  id: string
  name: string
  status: "active" | "completed" | "paused" | "archived"
  progress: number
  team: string[]
  budget: number
  spent: number
  startDate: string
  endDate: string
  category: string
  description: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  email: string
  department: string
  status: "online" | "offline" | "away"
  projectCount: number
}

export interface MetricData {
  label: string
  value: string
  change: number
  trend: number[]
}

export interface Activity {
  id: string
  user: string
  action: string
  target: string
  timestamp: string
  type: "commit" | "review" | "deploy" | "comment"
}

export const metrics: MetricData[] = [
  {
    label: "Total Revenue",
    value: "$84,254",
    change: 12.5,
    trend: [30, 40, 35, 50, 49, 60, 70, 65, 80, 84],
  },
  {
    label: "Active Users",
    value: "2,847",
    change: 8.2,
    trend: [20, 22, 25, 23, 28, 26, 30, 29, 27, 28],
  },
  {
    label: "Deployments",
    value: "1,284",
    change: -2.4,
    trend: [50, 48, 52, 47, 45, 43, 46, 42, 40, 41],
  },
  {
    label: "Uptime",
    value: "99.98%",
    change: 0.02,
    trend: [99, 99, 100, 99, 100, 100, 99, 100, 100, 100],
  },
]

export const projects: Project[] = [
  {
    id: "proj-001",
    name: "Cloud Migration",
    status: "active",
    progress: 72,
    team: ["Alex Kim", "Sarah Chen", "Mike Ross"],
    budget: 150000,
    spent: 108000,
    startDate: "2025-09-01",
    endDate: "2026-03-15",
    category: "Infrastructure",
    description: "Migrating on-premise services to cloud infrastructure with zero downtime.",
  },
  {
    id: "proj-002",
    name: "Mobile App v3",
    status: "active",
    progress: 45,
    team: ["Emma Liu", "Tom Baker", "Lisa Park", "Jay Patel"],
    budget: 200000,
    spent: 90000,
    startDate: "2025-11-01",
    endDate: "2026-06-30",
    category: "Product",
    description: "Complete redesign of the mobile application with new features and improved UX.",
  },
  {
    id: "proj-003",
    name: "Analytics Pipeline",
    status: "completed",
    progress: 100,
    team: ["Sarah Chen", "David Wang"],
    budget: 75000,
    spent: 68000,
    startDate: "2025-06-01",
    endDate: "2025-12-01",
    category: "Data",
    description: "Real-time analytics pipeline for processing user behavior data at scale.",
  },
  {
    id: "proj-004",
    name: "Security Audit",
    status: "active",
    progress: 30,
    team: ["Mike Ross", "Nina Volkov"],
    budget: 50000,
    spent: 15000,
    startDate: "2026-01-15",
    endDate: "2026-04-30",
    category: "Security",
    description: "Comprehensive security audit and penetration testing of all systems.",
  },
  {
    id: "proj-005",
    name: "Design System",
    status: "paused",
    progress: 60,
    team: ["Emma Liu", "Lisa Park"],
    budget: 40000,
    spent: 24000,
    startDate: "2025-10-01",
    endDate: "2026-02-28",
    category: "Design",
    description: "Unified design system with component library for consistent brand experience.",
  },
  {
    id: "proj-006",
    name: "API Gateway v2",
    status: "active",
    progress: 55,
    team: ["Alex Kim", "Jay Patel", "David Wang"],
    budget: 120000,
    spent: 66000,
    startDate: "2025-12-01",
    endDate: "2026-05-15",
    category: "Infrastructure",
    description: "Next-generation API gateway with improved rate limiting and caching.",
  },
]

export const teamMembers: TeamMember[] = [
  { id: "tm-001", name: "Alex Kim", role: "Lead Engineer", avatar: "AK", email: "alex@company.com", department: "Engineering", status: "online", projectCount: 3 },
  { id: "tm-002", name: "Sarah Chen", role: "Data Engineer", avatar: "SC", email: "sarah@company.com", department: "Data", status: "online", projectCount: 2 },
  { id: "tm-003", name: "Mike Ross", role: "Security Lead", avatar: "MR", email: "mike@company.com", department: "Security", status: "away", projectCount: 2 },
  { id: "tm-004", name: "Emma Liu", role: "Product Designer", avatar: "EL", email: "emma@company.com", department: "Design", status: "online", projectCount: 2 },
  { id: "tm-005", name: "Tom Baker", role: "iOS Developer", avatar: "TB", email: "tom@company.com", department: "Engineering", status: "offline", projectCount: 1 },
  { id: "tm-006", name: "Lisa Park", role: "UI Engineer", avatar: "LP", email: "lisa@company.com", department: "Design", status: "online", projectCount: 2 },
  { id: "tm-007", name: "Jay Patel", role: "Backend Engineer", avatar: "JP", email: "jay@company.com", department: "Engineering", status: "online", projectCount: 2 },
  { id: "tm-008", name: "David Wang", role: "ML Engineer", avatar: "DW", email: "david@company.com", department: "Data", status: "away", projectCount: 2 },
  { id: "tm-009", name: "Nina Volkov", role: "Security Analyst", avatar: "NV", email: "nina@company.com", department: "Security", status: "online", projectCount: 1 },
]

export const recentActivity: Activity[] = [
  { id: "act-001", user: "Alex Kim", action: "deployed", target: "API Gateway v2.1.0", timestamp: "2 min ago", type: "deploy" },
  { id: "act-002", user: "Sarah Chen", action: "merged PR", target: "analytics-pipeline#142", timestamp: "15 min ago", type: "commit" },
  { id: "act-003", user: "Emma Liu", action: "reviewed", target: "mobile-app#89", timestamp: "32 min ago", type: "review" },
  { id: "act-004", user: "Mike Ross", action: "commented on", target: "security-audit#7", timestamp: "1 hr ago", type: "comment" },
  { id: "act-005", user: "Jay Patel", action: "pushed to", target: "api-gateway/feature-rate-limit", timestamp: "1 hr ago", type: "commit" },
  { id: "act-006", user: "Lisa Park", action: "deployed", target: "design-system#3.2.0", timestamp: "2 hr ago", type: "deploy" },
  { id: "act-007", user: "Tom Baker", action: "reviewed", target: "mobile-app#88", timestamp: "3 hr ago", type: "review" },
  { id: "act-008", user: "David Wang", action: "merged PR", target: "analytics-pipeline#141", timestamp: "4 hr ago", type: "commit" },
]

export const chartData = [
  { name: "Mon", revenue: 4200, users: 240, deploys: 12 },
  { name: "Tue", revenue: 3800, users: 220, deploys: 18 },
  { name: "Wed", revenue: 5100, users: 280, deploys: 15 },
  { name: "Thu", revenue: 4600, users: 260, deploys: 22 },
  { name: "Fri", revenue: 5800, users: 310, deploys: 28 },
  { name: "Sat", revenue: 3200, users: 180, deploys: 8 },
  { name: "Sun", revenue: 2800, users: 150, deploys: 5 },
]
