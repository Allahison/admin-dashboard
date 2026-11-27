import { lazy, Suspense, useMemo, useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, CircleDollarSign, MoreHorizontal, UserCheck, UsersRound, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { StatCard } from '../components/ui/StatCard'
import { activityEvents, dashboardDateLabel, monthlyRevenueTotal, planBreakdown, revenueChange, revenuePeriods, totalSubscribers, type RevenuePeriod } from '../data/dashboard'
import { defaultAdminProfile, isAdminProfile, profileStorageKey } from '../data/profile'
import { useStoredValue } from '../hooks/useStoredValue'
import { useUsers } from '../features/users/useUsers'
import { downloadCsv } from '../utils/downloadCsv'
import { useToast } from '../components/ui/toastContext'

const RevenueChart = lazy(() => import('./RevenueChart'))

export function DashboardPage() {
  const { users, loadError } = useUsers()
  const showToast = useToast()
  const profile = useStoredValue(profileStorageKey, defaultAdminProfile, isAdminProfile)
  const [period, setPeriod] = useState<RevenuePeriod>('This year')
  const activeUsers = useMemo(() => users.filter((user) => user.status === 'Active').length, [users])
  const firstName = profile.value.name.trim().split(/\s+/)[0] || 'there'
  const recentActivity = useMemo(() => activityEvents.flatMap((event) => {
    const user = users.find((item) => item.id === event.userId)
    return user ? [{ ...event, user }] : []
  }), [users])

  function exportRows(filename: string, rows: ReadonlyArray<ReadonlyArray<string | number>>, message: string) {
    try {
      downloadCsv(filename, rows)
      showToast(message)
    } catch (error) {
      showToast(error instanceof Error ? `Export failed: ${error.message}` : 'The report could not be exported.', 'error')
    }
  }

  function exportReport() {
    const rows = [
      ['Northstar workspace report', dashboardDateLabel],
      ['Metric', 'Value'],
      ['Team members', users.length],
      ['Active members', activeUsers],
      ['Monthly revenue (USD)', monthlyRevenueTotal],
      ['Total subscribers', totalSubscribers],
      [],
      ['Plan', 'Subscribers', 'Share'],
      ...planBreakdown.map((plan) => [
        plan.name,
        plan.subscribers,
        `${Math.round((plan.subscribers / totalSubscribers) * 100)}%`,
      ]),
      [],
      ['Name', 'Email', 'Role', 'Status'],
      ...users.map((user) => [user.name, user.email, user.role, user.status]),
    ]

    exportRows('northstar-workspace-report.csv', rows, 'Report exported as a CSV file.')
  }

  function exportPlanDistribution() {
    const rows = [
      ['Plan distribution', dashboardDateLabel],
      ['Plan', 'Subscribers', 'Share'],
      ...planBreakdown.map((plan) => [
        plan.name,
        plan.subscribers,
        `${Math.round((plan.subscribers / totalSubscribers) * 100)}%`,
      ]),
      ['Total subscribers', totalSubscribers, '100%'],
    ]

    exportRows('northstar-plan-distribution.csv', rows, 'Plan distribution exported as a CSV file.')
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div><p className="page-eyebrow">{dashboardDateLabel}</p><h1>Good morning, {firstName} <span>✦</span></h1><p className="page-subtitle">Here’s what’s happening across your workspace.</p></div>
        <button type="button" className="secondary-button" onClick={exportReport}><ArrowDownToLine size={16} /> Export report</button>
      </div>
      {loadError && <div className="notice notice--error" role="alert">{loadError} User data is unavailable until it is repaired.</div>}
      <section className="stats-grid" aria-label="Workspace statistics">
        <StatCard label="Team members" value={users.length.toLocaleString()} change="12.8%" comparison="vs. last month" icon={UsersRound} tone="green" />
        <StatCard label="Active members" value={activeUsers.toLocaleString()} change="8.2%" comparison="vs. last month" icon={UserCheck} tone="blue" />
        <StatCard label="Monthly revenue" value={`$${monthlyRevenueTotal.toLocaleString()}`} change={revenueChange} comparison="vs. last month" icon={CircleDollarSign} tone="amber" />
        <StatCard label="Avg. subscription" value="$32.40" change="4.3%" comparison="vs. last month" icon={WalletCards} tone="purple" />
      </section>
      <div className="dashboard-grid">
        <section className="panel revenue-panel" id="revenue" aria-labelledby="revenue-title">
          <div className="panel-header">
            <div><h2 id="revenue-title">Revenue overview</h2><p>Track how your workspace is growing</p></div>
            <select
              aria-label="Revenue chart period"
              value={period}
              onChange={(event) => {
                const selectedPeriod = revenuePeriods.find((option) => option === event.currentTarget.value)
                if (selectedPeriod) setPeriod(selectedPeriod)
              }}
            >
              {revenuePeriods.map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div className="revenue-total"><strong>${monthlyRevenueTotal.toLocaleString()}</strong><span>USD</span><span className="revenue-change"><ArrowUpRight size={14} /> {revenueChange}</span><small>vs. last period</small></div>
          <div className="chart-wrap">
            <Suspense fallback={<div className="chart-loading" role="status">Loading revenue chart…</div>}>
              <RevenueChart period={period} />
            </Suspense>
          </div>
          <div className="chart-legend"><span><i /> Revenue</span><span>Updated just now</span></div>
        </section>
        <section className="panel plan-panel">
          <div className="panel-header"><div><h2>Plan distribution</h2><p>Current customer subscriptions</p></div><button type="button" className="more-button" aria-label="Export plan distribution CSV" title="Export plan distribution CSV" onClick={exportPlanDistribution}><MoreHorizontal size={19} /></button></div>
          <div className="plan-total"><strong>{totalSubscribers.toLocaleString()}</strong><span>total subscribers</span></div>
          <div className="plan-bars">
            {planBreakdown.map((plan) => {
              const share = Math.round((plan.subscribers / totalSubscribers) * 100)
              return (
                <div key={plan.name}>
                  <span className="plan-label"><i className={`plan-dot plan-dot--${plan.tone}`} />{plan.name}<b>{share}%</b></span>
                  <span className="plan-track"><i style={{ width: `${share}%` }} /></span>
                  <small>{plan.subscribers.toLocaleString()} subscribers</small>
                </div>
              )
            })}
          </div>
          <Link className="panel-link" to="/users">View customer list <ArrowUpRight size={14} /></Link>
        </section>
        <section className="panel activity-panel">
          <div className="panel-header"><div><h2>Recent activity</h2><p>Latest workspace updates</p></div><span className="more-button" aria-hidden="true"><MoreHorizontal size={19} /></span></div>
          <div className="activity-list">
            {recentActivity.map(({ user, ...item }) => <div className="activity-row" key={user.id}><span className={`activity-avatar activity-avatar--${item.tone}`}>{user.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span><span className="activity-copy"><strong>{user.name}</strong><small>{item.detail}</small></span><time>{item.time}</time></div>)}
          </div>
          <Link className="activity-all" to="/users">View all activity <ArrowUpRight size={14} /></Link>
        </section>
      </div>
      <p className="demo-disclaimer">Demo dashboard · Charts and financial figures are illustrative sample data.</p>
    </div>
  )
}
