import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string
  change: string
  comparison: string
  icon: LucideIcon
  tone: 'green' | 'blue' | 'amber' | 'purple'
}

export function StatCard({ label, value, change, comparison, icon: Icon, tone }: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-card__top"><span>{label}</span><span className={`stat-icon stat-icon--${tone}`}><Icon size={17} /></span></div>
      <strong className="stat-value">{value}</strong>
      <div className="stat-comparison"><span className="change-pill">↗ {change}</span><span>{comparison}</span></div>
    </article>
  )
}
