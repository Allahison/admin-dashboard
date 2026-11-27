import { initialUsers } from './initialUsers'
import type { User } from './types'

const storageKey = 'northstar-admin-users-v2'

function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) return false
  const user = value as Record<string, unknown>
  return typeof user.id === 'string'
    && typeof user.name === 'string'
    && typeof user.email === 'string'
    && (user.role === 'Admin' || user.role === 'Editor' || user.role === 'Viewer')
    && (user.status === 'Active' || user.status === 'Invited' || user.status === 'Suspended')
    && typeof user.joinedAt === 'string'
}

export function readUsers(): User[] {
  const saved = window.localStorage.getItem(storageKey)
  if (saved === null) return initialUsers

  let parsed: unknown
  try {
    parsed = JSON.parse(saved)
  } catch {
    throw new Error('Saved user data is invalid. Clear this app’s stored data to reload the demo list.')
  }

  if (!Array.isArray(parsed) || !parsed.every(isUser)) {
    throw new Error('Saved user data has an unexpected format. Clear this app’s stored data to reload the demo list.')
  }
  return parsed
}

export function writeUsers(users: User[]): void {
  window.localStorage.setItem(storageKey, JSON.stringify(users))
}
