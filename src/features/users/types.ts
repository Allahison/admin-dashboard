export type UserRole = 'Admin' | 'Editor' | 'Viewer'
export type UserStatus = 'Active' | 'Invited' | 'Suspended'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  joinedAt: string
}

export type UserDraft = Omit<User, 'id' | 'joinedAt'>
