import { describe, expect, it } from 'vitest'
import { filterUsers } from './filterUsers'
import { initialUsers } from './initialUsers'

describe('filterUsers', () => {
  it('matches a name or email without case sensitivity', () => {
    expect(filterUsers(initialUsers, 'AYESHA.KHAN@NORTHSTAR.EXAMPLE', 'All roles', 'All statuses').map((user) => user.id))
      .toEqual(['u-1001'])
  })

  it('combines search, role, and status filters', () => {
    expect(filterUsers(initialUsers, 'bilal', 'Editor', 'Active').map((user) => user.name))
      .toEqual(['Bilal Hussain'])
  })

  it('returns an empty result when no user matches all filters', () => {
    expect(filterUsers(initialUsers, 'nobody@example.com', 'Admin', 'Active')).toEqual([])
  })
})
