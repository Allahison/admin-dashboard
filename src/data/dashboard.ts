import { initialUsers } from '../features/users/initialUsers'

export const dashboardDateLabel = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
}).format(new Date(2025, 11, 31))

export const monthlyRevenueTotal = 48_290
const previousPeriodRevenue = 42_129
export const revenueChange = `${((monthlyRevenueTotal / previousPeriodRevenue - 1) * 100).toFixed(1)}%`

export const monthlyRevenue = [
  { month: 'Jan', revenue: 24_800 },
  { month: 'Feb', revenue: 31_200 },
  { month: 'Mar', revenue: 28_400 },
  { month: 'Apr', revenue: 38_900 },
  { month: 'May', revenue: 35_600 },
  { month: 'Jun', revenue: 40_200 },
  { month: 'Jul', revenue: 38_600 },
  { month: 'Aug', revenue: 44_100 },
  { month: 'Sep', revenue: 41_800 },
  { month: 'Oct', revenue: 45_600 },
  { month: 'Nov', revenue: previousPeriodRevenue },
  { month: 'Dec', revenue: monthlyRevenueTotal },
]

export const revenuePeriods = ['This year', 'Last 6 months', 'Last 4 months'] as const
export type RevenuePeriod = typeof revenuePeriods[number]

export function getRevenueForPeriod(period: RevenuePeriod) {
  if (period === 'Last 6 months') return monthlyRevenue.slice(-6)
  if (period === 'Last 4 months') return monthlyRevenue.slice(-4)
  return monthlyRevenue
}

export const planBreakdown = [
  { name: 'Starter', subscribers: 616, tone: 'starter' },
  { name: 'Growth', subscribers: 437, tone: 'growth' },
  { name: 'Scale', subscribers: 231, tone: 'scale' },
] as const

export const totalSubscribers = planBreakdown.reduce((total, plan) => total + plan.subscribers, 0)

export const activityEvents = [
  { userId: 'u-1008', detail: 'updated customer notes', time: '12 min ago', tone: 'peach' },
  { userId: 'u-1006', detail: 'reviewed workspace activity', time: '48 min ago', tone: 'lavender' },
  { userId: 'u-1004', detail: 'completed a customer follow-up', time: '2 hours ago', tone: 'mint' },
  { userId: 'u-1002', detail: 'shared a customer handoff', time: '4 hours ago', tone: 'blue' },
].filter((event) => initialUsers.some((user) => user.id === event.userId))
