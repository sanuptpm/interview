import { Link } from 'react-router-dom'
import { cloudEnabled, signOut, useCloud } from '../lib/cloudSync.js'
import GoogleButton from './GoogleButton.jsx'

const syncText = { saved: 'Synced', saving: 'Saving…', error: 'Sync error' }

// Sign in with Google to sync highlights. compact = small status link for question pages.
function AccountButton({ compact = false }) {
  const cloud = useCloud()
  if (!cloudEnabled) return null

  if (compact) {
    return (
      <Link to="/index#my-highlights" className="px-2 py-1 text-xs text-slate-400 hover:text-indigo-600">
        {cloud.status === 'signed-in' ? '☁ ' + syncText[cloud.sync] : 'Sign in to sync'}
      </Link>
    )
  }

  if (cloud.status === 'loading') return <p className="text-sm text-slate-400">Checking sign-in…</p>

  if (cloud.status !== 'signed-in') {
    return (
      <div>
        <GoogleButton>Sign in with Google to sync</GoogleButton>
        {cloud.error && <p className="mt-1 text-xs text-rose-600">Sign-in failed: {cloud.error}</p>}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      {cloud.user.photo && (
        <img src={cloud.user.photo} alt="" referrerPolicy="no-referrer" className="h-7 w-7 rounded-full" />
      )}
      <div className="leading-tight">
        <p className="font-medium text-slate-800">{cloud.user.name}</p>
        <p className={'text-xs ' + (cloud.sync === 'error' ? 'text-rose-600' : 'text-emerald-600')}>
          ☁ {syncText[cloud.sync]}
          {cloud.sync === 'error' && cloud.error ? ' (' + cloud.error + ')' : ''}
        </p>
      </div>
      <button type="button" onClick={signOut} className="ml-2 text-xs text-slate-400 hover:text-slate-700">
        Sign out
      </button>
    </div>
  )
}

export default AccountButton
