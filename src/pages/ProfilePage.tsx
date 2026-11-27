import { useState, type FormEvent } from 'react'
import { Camera, UserRound } from 'lucide-react'
import { useStoredValue } from '../hooks/useStoredValue'
import { defaultAdminProfile, getProfileInitials, isAdminProfile, profileStorageKey } from '../data/profile'
import { useToast } from '../components/ui/toastContext'

export function ProfilePage() {
  const stored = useStoredValue(profileStorageKey, defaultAdminProfile, isAdminProfile)
  const showToast = useToast()
  const [draft, setDraft] = useState(stored.value)
  const initials = getProfileInitials(draft.name)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (stored.save(draft)) {
      showToast('Your profile has been saved on this device.')
    }
  }

  return (
    <div className="settings-page">
      <div className="page-heading"><div><p className="page-eyebrow">YOUR ACCOUNT</p><h1>My profile</h1><p className="page-subtitle">Personal details visible to your workspace.</p></div></div>
      <div className="settings-layout">
        <section className="panel profile-card">
          <div className="profile-cover" />
          <div className="profile-avatar-wrap"><span className="profile-avatar">{initials}</span><span className="avatar-edit" aria-hidden="true"><Camera size={15} /></span></div>
          <h2>{draft.name || 'Your name'}</h2><p>{draft.title}</p>
          <span className="profile-plan"><UserRound size={14} /> Workspace admin</span>
          <div className="profile-card-note">Profile image uploads are not connected in this demo.</div>
        </section>
        <section className="panel form-panel">
          <div className="form-panel-heading"><h2>Personal information</h2><p>Update your details and how teammates see you.</p></div>
          {stored.error && <div className="notice notice--error" role="alert">{stored.error}</div>}
          <form className="settings-form" onSubmit={submit}>
            <label>Full name<input required maxLength={80} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></label>
            <label>Email address<input required type="email" maxLength={254} value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /></label>
            <label>Job title<input maxLength={80} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
            <label>Time zone<select value={draft.timezone} onChange={(event) => setDraft({ ...draft, timezone: event.target.value })}><option value="America/Los_Angeles">Pacific Time (Los Angeles)</option><option value="America/New_York">Eastern Time (New York)</option><option value="Europe/London">London</option><option value="Asia/Karachi">Pakistan Standard Time</option></select></label>
            <div className="settings-form-footer"><span>Changes are stored locally for this demo.</span><button className="primary-button" type="submit" disabled={!stored.loaded}>Save profile</button></div>
          </form>
        </section>
      </div>
    </div>
  )
}
