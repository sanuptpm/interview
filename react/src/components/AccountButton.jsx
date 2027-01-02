import { Link } from 'react-router-dom'
import { cloudEnabled, syncText, useCloud } from '../lib/cloudSync.js'
import GoogleButton from './GoogleButton.jsx'

// Sign in with Google to sync highlights. Once signed in it shows only a sync problem:
// the name, sync status and Log out button are in the page header (UserMenu).
// compact = small status link for question pages.
function AccountButton({ compact = false }) {
  const cloud = useCloud()
  if (!cloudEnabled) return null

  if (compact) {
    return (
      <Link to="/index#my-highlights" className="px-2 py-1 text-sm text-slate-600 hover:text-(--accent)">
        {cloud.status === 'signed-in' ? '☁ ' + syncText[cloud.sync] : 'Sign in to sync'}
      </Link>
    )
  }

  if (cloud.status === 'loading') return <p className="mt-3 text-sm text-slate-400">Checking sign-in…</p>

  if (cloud.status !== 'signed-in') {
    return (
      <div className="mt-3">
        <GoogleButton>Sign in with Google to sync</GoogleButton>
        {cloud.error && <p className="mt-1 text-xs text-rose-600">Sign-in failed: {cloud.error}</p>}
      </div>
    )
  }

  if (cloud.sync !== 'error') return null
  return <p className="mt-3 text-sm text-rose-600">Sync error{cloud.error ? ': ' + cloud.error : ''}</p>
}

export default AccountButton
