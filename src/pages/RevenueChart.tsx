import { useEffect } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { getRevenueForPeriod, type RevenuePeriod } from '../data/dashboard'

function formatCurrency(value: number) {
  return `$${(value / 1000).toFixed(0)}k`
}

export default function RevenueChart({ period }: { period: RevenuePeriod }) {
  useEffect(() => () => {
    document.getElementById('recharts_measurement_span')?.remove()
  }, [])

  const data = getRevenueForPeriod(period)

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 8, right: 7, left: -12, bottom: 0 }}>
        <defs><linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.16} /><stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} /></linearGradient></defs>
        <CartesianGrid stroke="var(--color-border)" vertical={false} />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} dy={10} />
        <YAxis axisLine={false} tickLine={false} tickFormatter={formatCurrency} tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} />
        <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']} contentStyle={{ border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12, boxShadow: 'var(--shadow-popover)' }} />
        <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#revenueGradient)" activeDot={{ r: 5, fill: 'var(--color-primary)', stroke: 'var(--color-surface)', strokeWidth: 3 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
