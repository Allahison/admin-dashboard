import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { readUsers, writeUsers } from './userStorage'
import { UsersContext } from './UsersContext'
import type { User, UserDraft } from './types'

export function UsersProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => {
    try {
      return { users: readUsers(), loadError: '' }
    } catch (error) {
      return {
        users: [] as User[],
        loadError: error instanceof Error ? error.message : 'Unable to load saved users.',
      }
    }
  })

  const commit = useCallback((nextUsers: User[]) => {
    writeUsers(nextUsers)
    setState({ users: nextUsers, loadError: '' })
  }, [])

  const addUser = useCallback((draft: UserDraft) => {
    if (state.users.some((user) => user.email.toLowerCase() === draft.email.toLowerCase())) {
      throw new Error('A user with this email address already exists.')
    }
    const user: User = { ...draft, id: crypto.randomUUID(), joinedAt: new Date().toISOString().slice(0, 10) }
    commit([user, ...state.users])
  }, [commit, state.users])

  const updateUser = useCallback((id: string, draft: UserDraft) => {
    if (state.users.some((user) => user.id !== id && user.email.toLowerCase() === draft.email.toLowerCase())) {
      throw new Error('A user with this email address already exists.')
    }
    const nextUsers = state.users.map((user) => user.id === id ? { ...user, ...draft } : user)
    if (nextUsers.every((user, index) => user === state.users[index])) throw new Error('This user could not be found.')
    commit(nextUsers)
  }, [commit, state.users])

  const deleteUser = useCallback((id: string) => {
    const nextUsers = state.users.filter((user) => user.id !== id)
    if (nextUsers.length === state.users.length) throw new Error('This user could not be found.')
    commit(nextUsers)
  }, [commit, state.users])

  const value = useMemo(() => ({ ...state, addUser, updateUser, deleteUser }), [
    state, addUser, updateUser, deleteUser,
  ])
  return <UsersContext.Provider value={value}>{children}</UsersContext.Provider>
}
