import { createContext } from 'react'
import type { User, UserDraft } from './types'

export interface UsersContextValue {
  users: User[]
  loadError: string
  addUser: (draft: UserDraft) => void
  updateUser: (id: string, draft: UserDraft) => void
  deleteUser: (id: string) => void
}

export const UsersContext = createContext<UsersContextValue | null>(null)
