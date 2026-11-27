import { useEffect, useState } from 'react'
import { Mail, Moon, ShieldCheck } from 'lucide-react'
import { useStoredValue } from '../hooks/useStoredValue'
import { defaultPreferences, isPreferences, settingsStorageKey } from '../features/settings/preferences'
import { defaultAdminProfile, isAdminProfile, profileStorageKey } from '../data/profile'
import { useToast } from '../components/ui/toastContext'

export function SettingsPage() {
  const stored = useStoredValue(settingsStorageKey, defaultPreferences, isPreferences)
  const profile = useStoredValue(profileStorageKey, defaultAdminProfile, isAdminProfile)
  const showToast = useToast()
  const [draft, setDraft] = useState(stored.value)
  const isDirty = draft.productUpdates !== stored.value.productUpdates
    || draft.weeklyDigest !== stored.value.weeklyDigest
    || draft.quietMode !== stored.value.quietMode

  useEffect(() => {
    document.documentElement.dataset.quietMode = String(draft.quietMode)
    return () => {
      document.documentElement.dataset.quietMode = String(stored.value.quietMode)
    }
  }, [draft.quietMode, stored.value.quietMode])

  function toggle(key: 'productUpdates' | 'weeklyDigest' | 'quietMode') {
    setDraft((current) => ({ ...current, [key]: !current[key] }))
  }

  function save() {
    if (stored.save(draft)) showToast('Preferences saved on this device.')
  }

  return (
    <div className="settings-page">
      <div className="page-heading"><div><p className="page-eyebrow">MAKE IT YOURS</p><h1>Settings</h1><p className="page-subtitle">Choose what you see and how Northstar keeps you in the loop.</p></div></div>
      {stored.error && <div className="notice notice--error" role="alert">{stored.error}</div>}
      <div className="settings-stack">
        <section className="panel preference-panel">
          <div className="preference-heading"><span className="preference-icon preference-icon--green"><Mail size={18} /></span><span><h2>Email notifications</h2><p>Decide which updates arrive in your inbox.</p></span></div>
          <PreferenceToggle title="Product updates" description="News about improvements and useful features." checked={draft.productUpdates} onChange={() => toggle('productUpdates')} />
          <PreferenceToggle title="Weekly activity digest" description="A Monday summary of your team's workspace activity." hint={`Digest will be sent to ${profile.value.email}.`} checked={draft.weeklyDigest} onChange={() => toggle('weeklyDigest')} />
        </section>
        <section className="panel preference-panel">
          <div className="preference-heading"><span className="preference-icon preference-icon--purple"><Moon size={18} /></span><span><h2>Interface preferences</h2><p>Keep the workspace comfortable to use.</p></span></div>
          <PreferenceToggle title="Quiet mode" description="Reduce decorative motion and visual effects." checked={draft.quietMode} onChange={() => toggle('quietMode')} />
        </section>
        <section className="panel security-note"><ShieldCheck size={19} /><div><strong>Demo privacy note</strong><p>These preferences are saved in your browser only. This demo does not connect to an account service or send notifications.</p></div></section>
        <div className="settings-actions"><span>Preferences are saved in this browser.</span><button type="button" className="primary-button" disabled={!stored.loaded || !isDirty} onClick={save}>Save preferences</button></div>
      </div>
    </div>
  )
}

function PreferenceToggle({ title, description, hint, checked, onChange }: { title: string; description: string; hint?: string; checked: boolean; onChange: () => void }) {
  return (
    <div className="preference-row"><span><strong>{title}</strong><small>{description}</small>{hint && <small className="preference-hint">{hint}</small>}</span><button type="button" role="switch" aria-checked={checked} aria-label={title} className={`toggle${checked ? ' toggle--on' : ''}`} onClick={onChange}><span /></button></div>
  )
}
