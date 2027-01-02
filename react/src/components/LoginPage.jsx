import { cloudEnabled } from '../lib/cloudSync.js'
import GoogleButton from './GoogleButton.jsx'

const features = [
  ['Answers you can say out loud', 'Short and in simple words, from basics to advanced.'],
  ['Examples with their output', 'See what the code does, and edit many of them live.'],
  ['Your highlights on every device', 'Mark the important lines and find them again later.'],
]

// Left: what the site offers. Right: sign in. One column on small screens, sign-in first.
function LoginPage({ loading, error }) {
  return (
    <main className="grid min-h-screen bg-white text-slate-900 lg:grid-cols-2">
      <section className="relative flex flex-col justify-center overflow-hidden bg-slate-950 px-6 py-12 text-white max-lg:order-2 sm:px-12 xl:px-20">
        <div aria-hidden="true" className="absolute -top-40 -left-40 size-[32rem] rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="relative mx-auto w-full max-w-lg">
          <h2 className="text-3xl font-bold tracking-tight text-balance xl:text-4xl">
            Crack your frontend &amp; backend interview
          </h2>

          <div aria-hidden="true" className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl">
            <p className="text-sm font-semibold text-indigo-300">What is a closure?</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              A function that remembers the variables from where it was created.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-xs leading-5 text-slate-200">
              {'const counter = () => {\n  let n = 0\n  return () => ++n\n}\nconst next = counter()\nnext()\nconsole.log(next())'}
            </pre>
            <p className="mt-2 rounded-lg bg-emerald-400/10 px-3 py-2 font-mono text-xs text-emerald-300">2</p>
          </div>

          <ul className="mt-8 space-y-4">
            {features.map(([title, text]) => (
              <li key={title} className="flex gap-3">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-indigo-400">
                  <path d="m4 10.5 4 4 8-9" />
                </svg>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-sm text-slate-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-16 sm:px-12">
        <div className="w-full max-w-sm">
          <p className="text-lg font-bold text-indigo-600">SmAll Interview Cracker</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">Log in to continue</h1>
          <p className="mt-2 text-slate-500">Use your Google account to open the questions and coding programs.</p>

          <div className="mt-8">
            {loading ? (
              <p role="status" className="flex h-12 items-center justify-center rounded-xl bg-slate-100 text-sm text-slate-500">
                Checking sign-in…
              </p>
            ) : cloudEnabled ? (
              <GoogleButton className="h-12 w-full rounded-xl text-base">Continue with Google</GoogleButton>
            ) : (
              <p className="text-sm text-rose-600">Sign-in is not set up. Check the Firebase settings in .env.</p>
            )}
            {error && (
              <p role="alert" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                Sign-in failed: {error}
              </p>
            )}
          </div>

          <p className="mt-6 text-sm text-slate-500">No new password needed. You stay logged in on this browser until you log out.</p>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
