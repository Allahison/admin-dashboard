import { useContext } from 'react'
import { UsersContext } from './UsersContext'

export function useUsers() {
  const context = useContext(UsersContext)
  if (context === null) throw new Error('useUsers must be used within a UsersProvider.')
  return context
}
