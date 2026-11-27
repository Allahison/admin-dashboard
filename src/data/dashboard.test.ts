import { describe, expect, it } from 'vitest'
import { activityEvents, getRevenueForPeriod, monthlyRevenue, monthlyRevenueTotal, planBreakdown, revenueChange, totalSubscribers } from './dashboard'
import { initialUsers } from '../features/users/initialUsers'

describe('dashboard sample data', () => {
  it('keeps the revenue series within the reported KPI and ends at that value', () => {
    expect(monthlyRevenue[monthlyRevenue.length - 1]?.revenue).toBe(monthlyRevenueTotal)
    expect(Math.max(...monthlyRevenue.map(({ revenue }) => revenue))).toBe(monthlyRevenueTotal)
    expect(revenueChange).toBe('14.6%')
  })

  it('returns monthly data matching each selected chart range', () => {
    expect(getRevenueForPeriod('This year')).toHaveLength(12)
    expect(getRevenueForPeriod('Last 6 months')).toHaveLength(6)
    expect(getRevenueForPeriod('Last 4 months').map(({ month }) => month))
      .toEqual(['Sep', 'Oct', 'Nov', 'Dec'])
  })

  it('keeps subscription counts and activity members aligned with workspace data', () => {
    expect(planBreakdown.reduce((total, plan) => total + plan.subscribers, 0)).toBe(totalSubscribers)
    expect(activityEvents.every((event) => initialUsers.some((user) => user.id === event.userId))).toBe(true)
  })
})
