import { signOut, useCloud } from '../lib/cloudSync.js'

// Page header: who is logged in, and a Log out button. Shows nothing when logged out.
function UserMenu() {
  const { status, user } = useCloud()
  if (status !== 'signed-in') return null

  return (
    <div data-print-hide className="flex shrink-0 items-center gap-2 text-sm">
      {user.photo ? (
        <img src={user.photo} alt="" referrerPolicy="no-referrer" className="size-8 rounded-full" />
      ) : (
        <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
          {user.name?.[0]?.toUpperCase()}
        </span>
      )}
      <span className="max-w-40 truncate font-medium text-slate-700 max-sm:hidden" title={user.email}>
        {user.name}
      </span>
      <button
        type="button"
        onClick={signOut}
        className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium whitespace-nowrap text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
      >
        Log out
      </button>
    </div>
  )
}

export default UserMenu
