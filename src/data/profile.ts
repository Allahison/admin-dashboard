export interface AdminProfile {
  name: string
  email: string
  title: string
  timezone: string
}

export const profileStorageKey = 'northstar-admin-profile-v2'

export const defaultAdminProfile: AdminProfile = {
  name: 'Ayesha Khan',
  email: 'ayesha.khan@northstar.example',
  title: 'Workspace administrator',
  timezone: 'Asia/Karachi',
}

export function isAdminProfile(value: unknown): value is AdminProfile {
  if (typeof value !== 'object' || value === null) return false
  const profile = value as Record<string, unknown>
  return typeof profile.name === 'string'
    && typeof profile.email === 'string'
    && typeof profile.title === 'string'
    && typeof profile.timezone === 'string'
}

export function getProfileInitials(name: string) {
  const initials = name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0] ?? '').join('')
  return initials.toUpperCase() || 'NS'
}
