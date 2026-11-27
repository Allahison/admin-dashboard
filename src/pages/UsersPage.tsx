import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Pencil, Plus, Search, Trash2, UsersRound, X } from 'lucide-react'
import { useUsers } from '../features/users/useUsers'
import { filterUsers } from '../features/users/filterUsers'
import type { User, UserDraft, UserRole, UserStatus } from '../features/users/types'
import { useToast } from '../components/ui/toastContext'

const roles: UserRole[] = ['Admin', 'Editor', 'Viewer']
const statuses: UserStatus[] = ['Active', 'Invited', 'Suspended']

function UserDialog({
  user,
  onClose,
  onSave,
}: {
  user: User | null
  onClose: () => void
  onSave: (draft: UserDraft) => void
}) {
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [role, setRole] = useState<UserRole>(user?.role ?? 'Editor')
  const [status, setStatus] = useState<UserStatus>(user?.status ?? 'Active')
  const [error, setError] = useState('')
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedName = name.trim()
    const normalizedEmail = email.trim()
    if (!normalizedName || !normalizedEmail) {
      setError('Name and email are required.')
      return
    }
    try {
      onSave({ name: normalizedName, email: normalizedEmail, role, status })
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save this user.')
    }
  }

  function keepFocusInDialog(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== 'Tab') return
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled])')
    if (!focusable || focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={dialogRef} className="user-dialog" role="dialog" aria-modal="true" aria-labelledby="user-dialog-title" onKeyDown={keepFocusInDialog}>
        <div className="dialog-heading"><div><p className="page-eyebrow">{user ? 'UPDATE RECORD' : 'NEW RECORD'}</p><h2 id="user-dialog-title">{user ? 'Edit user' : 'Add a user'}</h2></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={18} /></button></div>
        <form className="user-form" onSubmit={submit}>
          <label>Full name<input autoFocus required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Jamie Rivera" /></label>
          <label>Email address<input required type="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" /></label>
          <div className="form-row">
            <label>Role<select value={role} onChange={(event) => setRole(event.target.value as UserRole)}>{roles.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>Status<select value={status} onChange={(event) => setStatus(event.target.value as UserStatus)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="dialog-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button">{user ? 'Save changes' : 'Add user'}</button></div>
        </form>
      </section>
    </div>
  )
}

function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('')
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${value}T00:00:00`))
}

export function UsersPage() {
  const { users, loadError, addUser, updateUser, deleteUser } = useUsers()
  const showToast = useToast()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All roles')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [actionError, setActionError] = useState('')

  const filteredUsers = useMemo(
    () => filterUsers(users, search, roleFilter, statusFilter),
    [users, search, roleFilter, statusFilter],
  )

  function openCreate() {
    setEditingUser(null)
    setActionError('')
    setDialogOpen(true)
  }

  function openEdit(user: User) {
    setEditingUser(user)
    setActionError('')
    setDialogOpen(true)
  }

  function saveUser(draft: UserDraft) {
    if (editingUser) updateUser(editingUser.id, draft)
    else addUser(draft)
    setDialogOpen(false)
    showToast(editingUser ? 'User details updated.' : 'User added to the workspace.')
    setActionError('')
  }

  function removeUser(user: User) {
    if (!window.confirm(`Remove ${user.name} from this workspace?`)) return
    try {
      deleteUser(user.id)
      showToast(`${user.name} was removed.`)
      setActionError('')
    } catch (error) {
      setActionError(error instanceof Error ? error.message : 'Unable to remove this user.')
    }
  }

  return (
    <div className="users-page">
      <div className="page-heading">
        <div><p className="page-eyebrow">YOUR PEOPLE, IN ONE PLACE</p><h1>Users</h1><p className="page-subtitle">Manage the people who make your workspace work.</p></div>
        <button type="button" className="primary-button" onClick={openCreate}><Plus size={16} /> Add user</button>
      </div>
      {loadError && <div className="notice notice--error" role="alert">{loadError}</div>}
      {actionError && <div className="notice notice--error" role="alert">{actionError}</div>}
      <section className="panel users-panel" aria-label="User directory">
        <div className="users-panel-heading"><div className="users-title"><span className="users-title-icon"><UsersRound size={17} /></span><span><strong>All users</strong><small>{users.length} workspace members</small></span></div><span className="user-count">{filteredUsers.length} shown</span></div>
        <div className="table-toolbar">
          <label className="search-field"><Search size={16} /><span className="sr-only">Search users</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name or email" /></label>
          <div className="filter-controls">
            <label><span className="sr-only">Filter by role</span><select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}><option>All roles</option>{roles.map((role) => <option key={role}>{role}</option>)}</select></label>
            <label><span className="sr-only">Filter by status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
          </div>
        </div>
        <div className="table-scroll">
          <table className="users-table">
            <thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col">Date added</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {filteredUsers.length === 0 ? <tr><td className="table-empty" colSpan={5}>No users match these filters. Try changing your search.</td></tr>
                : filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td><div className="user-cell"><span className={`user-avatar user-avatar--${user.id.slice(-1)}`}>{initials(user.name)}</span><span><strong>{user.name}</strong><small>{user.email}</small></span></div></td>
                      <td><span className="role-label">{user.role}</span></td>
                      <td><span className={`status-badge status-badge--${user.status.toLowerCase()}`}><i />{user.status}</span></td>
                      <td className="date-cell">{formatDate(user.joinedAt)}</td>
                      <td><div className="row-actions"><button type="button" aria-label={`Edit ${user.name}`} onClick={() => openEdit(user)}><Pencil size={15} /></button><button type="button" aria-label={`Remove ${user.name}`} onClick={() => removeUser(user)}><Trash2 size={15} /></button></div></td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer"><span>Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong> members</span><div><button type="button" disabled>Previous</button><button type="button" disabled>Next</button></div></div>
      </section>
      <p className="demo-disclaimer">Demo user directory · Changes are stored in this browser only.</p>
      {dialogOpen && <UserDialog user={editingUser} onClose={() => setDialogOpen(false)} onSave={saveUser} />}
    </div>
  )
}
