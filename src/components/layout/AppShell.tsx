import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Bell,
  ChartNoAxesCombined,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  Menu,
  Settings,
  UsersRound,
} from 'lucide-react'
import { useStoredValue } from '../../hooks/useStoredValue'
import { defaultPreferences, isPreferences, settingsStorageKey } from '../../features/settings/preferences'
import { dashboardDateLabel } from '../../data/dashboard'
import { defaultAdminProfile, getProfileInitials, isAdminProfile, profileStorageKey } from '../../data/profile'

const navigation = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Users', to: '/users', icon: UsersRound },
  { label: 'Analytics', to: '/dashboard#revenue', icon: ChartNoAxesCombined },
]

const pageTitles: Record<string, string> = {
  '/dashboard': 'Overview',
  '/users': 'User management',
  '/profile': 'My profile',
  '/settings': 'Settings',
}

export function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [hasUnread, setHasUnread] = useState(true)
  const location = useLocation()
  const title = pageTitles[location.pathname] ?? 'Overview'
  const preferences = useStoredValue(settingsStorageKey, defaultPreferences, isPreferences)
  const profile = useStoredValue(profileStorageKey, defaultAdminProfile, isAdminProfile)

  useEffect(() => {
    document.title = `Northstar Admin — ${title}`
  }, [title])

  useEffect(() => {
    document.documentElement.dataset.quietMode = String(preferences.value.quietMode)
  }, [preferences.value.quietMode])

  return (
    <div className="app-shell min-h-screen">
      {menuOpen && <button className="drawer-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside id="app-sidebar" className={`sidebar${menuOpen ? ' sidebar--open' : ''}`}>
        <Link className="dashboard-brand" to="/dashboard">
          <span className="dashboard-brand__mark">
            <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true">
              <path d="M16 3 19.5 12.5 29 16l-9.5 3.5L16 29l-3.5-9.5L3 16l9.5-3.5L16 3Z" fill="currentColor" />
              <circle cx="16" cy="16" r="2.5" fill="var(--color-primary)" />
            </svg>
          </span>
          <span className="dashboard-brand__wordmark">Northstar</span>
        </Link>
        <div className="workspace-switcher">
          <span className="workspace-avatar">L</span>
          <span className="workspace-copy"><strong>Lahore Studio</strong><small>Pro workspace</small></span>
          <ChevronDown size={15} />
        </div>
        <p className="side-label">WORKSPACE</p>
        <nav className="side-nav" aria-label="Workspace navigation">
          {navigation.map(({ label, to, icon: Icon }) => {
            const isActive = label === 'Analytics'
              ? location.pathname === '/dashboard' && location.hash === '#revenue'
              : location.pathname === to && (label !== 'Overview' || location.hash !== '#revenue')

            return (
              <Link
                key={label}
                to={to}
                className={`side-link${isActive ? ' side-link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
                {label === 'Users' && <span className="nav-count">8</span>}
              </Link>
            )
          })}
        </nav>
        <p className="side-label side-label--secondary">PREFERENCES</p>
        <nav className="side-nav" aria-label="Personal navigation">
          <NavLink to="/profile" className={({ isActive }) => `side-link${isActive ? ' side-link--active' : ''}`} onClick={() => setMenuOpen(false)}>
            <UsersRound size={17} strokeWidth={1.8} /><span>My profile</span>
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `side-link${isActive ? ' side-link--active' : ''}`} onClick={() => setMenuOpen(false)}>
            <Settings size={17} strokeWidth={1.8} /><span>Settings</span>
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><span className="help-card__icon"><CircleHelp size={17} /></span><strong>Need a hand?</strong><p>Visit our help center for tips and answers.</p><a href="mailto:support@northstar.example">Get support <span>↗</span></a></div>
          <div className="account-card">
            <span className="account-avatar">{getProfileInitials(profile.value.name)}</span><span className="account-copy"><strong>{profile.value.name}</strong><small>{profile.value.email}</small></span><ChevronDown size={14} />
          </div>
        </div>
      </aside>
      <div className="dashboard-main">
        <header className="topbar">
          <button type="button" className="mobile-nav-button" aria-label="Open navigation menu" aria-controls="app-sidebar" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu size={20} /></button>
          <div className="breadcrumbs"><span>Workspace</span><span>/</span><strong>{title}</strong></div>
          <div className="topbar-actions">
            <span className="demo-pill">DEMO DATA</span>
            <div className="notification-wrap">
              <button type="button" className="icon-button" aria-label="Notifications" aria-expanded={notificationsOpen} aria-controls="notification-popover" onClick={() => setNotificationsOpen((open) => !open)}>
                <Bell size={17} />{hasUnread && <i />}
              </button>
              {notificationsOpen && <section className="notification-popover" id="notification-popover" aria-label="Recent notifications">
                <div className="notification-heading"><strong>Notifications</strong><button type="button" onClick={() => setHasUnread(false)}>Mark all read</button></div>
                <p className="notification-item"><span className="notification-dot" /><span><strong>Workspace is looking good</strong><small>Your team overview is up to date.</small></span></p>
                <p className="notification-item"><span className="notification-dot notification-dot--muted" /><span><strong>Welcome to Northstar</strong><small>Explore your workspace dashboard.</small></span></p>
              </section>}
            </div>
            <span className="topbar-divider" /><span className="topbar-date">{dashboardDateLabel}</span>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  )
}
