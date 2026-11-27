import type { User } from './types'

export function filterUsers(users: User[], query: string, role: string, status: string) {
  const normalizedQuery = query.trim().toLowerCase()

  return users.filter((user) => {
    const matchesQuery = normalizedQuery.length === 0
      || `${user.name} ${user.email}`.toLowerCase().includes(normalizedQuery)
    const matchesRole = role === 'All roles' || user.role === role
    const matchesStatus = status === 'All statuses' || user.status === status
    return matchesQuery && matchesRole && matchesStatus
  })
}
