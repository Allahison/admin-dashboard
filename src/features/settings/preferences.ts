export interface Preferences {
  productUpdates: boolean
  weeklyDigest: boolean
  quietMode: boolean
}

export const settingsStorageKey = 'northstar-admin-settings-v1'

export const defaultPreferences: Preferences = {
  productUpdates: true,
  weeklyDigest: false,
  quietMode: false,
}

export function isPreferences(value: unknown): value is Preferences {
  if (typeof value !== 'object' || value === null) return false
  const preferences = value as Record<string, unknown>
  return typeof preferences.productUpdates === 'boolean'
    && typeof preferences.weeklyDigest === 'boolean'
    && typeof preferences.quietMode === 'boolean'
}
