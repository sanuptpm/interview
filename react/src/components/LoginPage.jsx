import { cloudEnabled } from '../lib/cloudSync.js'
import { noteTopics } from '../lib/noteTopics.js'
import { groupPages } from '../lib/topicGroups.js'
import GoogleButton from './GoogleButton.jsx'

// Rounded down, so they stay true when content is added. Exact numbers are on the Index page.
const contents = [
  ['1,600+', 'interview questions', 'Short answers in simple words, with examples'],
  ['590+', 'short notes', 'Each with an easy trick to remember it'],
  ['780+', 'practice MCQs', 'Your score, and why each answer is right'],
  ['6', 'AWS practice tests', '390 Cloud Practitioner questions and a study guide'],
]

// The topics in the same groups as the home page
const topicGroups = groupPages(noteTopics.map(({ title, questions }) => ({ title, path: questions })))

// Left: what the site offers. Right: sign in. One column on small screens, sign-in first.
function LoginPage({ loading, error }) {
  return (
    <main className="grid min-h-screen bg-white text-slate-900 lg:grid-cols-2">
      <section className="relative flex flex-col justify-center overflow-hidden bg-slate-950 px-6 py-12 text-white max-lg:order-2 sm:px-12 xl:px-20">
        <div aria-hidden="true" className="absolute -top-40 -left-40 size-[32rem] rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="relative mx-auto w-full max-w-lg">
          <h2 className="text-3xl font-bold tracking-tight text-balance xl:text-4xl">
            Crack your next tech interview
          </h2>
          <p className="mt-3 text-slate-300">
            {noteTopics.length} topics, from the basics to advanced. Learn, revise and test yourself in one place.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {contents.map(([count, name, text]) => (
              <li key={name} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold">
                  <span className="text-2xl font-bold text-indigo-300">{count}</span> {name}
                </p>
                <p className="mt-1 text-sm text-slate-400">{text}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-8 space-y-3 text-sm">
            {topicGroups.map((group) => (
              <div key={group.title} className="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-3">
                <dt className="text-slate-400">{group.title}</dt>
                <dd className="font-medium text-slate-100">{group.pages.map((page) => page.title).join(', ')}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
            <p className="font-semibold text-indigo-300">What is a closure?</p>
            <p className="mt-1 text-slate-300">A function that remembers the variables from where it was created.</p>
            <p className="mt-3 rounded-lg bg-emerald-400/10 px-3 py-2 text-emerald-200">
              <strong>Easy to remember: </strong>a closure is a backpack. The function carries its variables from home.
            </p>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-16 sm:px-12">
        <div className="w-full max-w-sm">
          <p className="text-lg font-bold text-indigo-600">SmAll Interview Cracker</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">Log in to continue</h1>
          <p className="mt-2 text-slate-500">Use your Google account to open the questions, short notes, MCQs and AWS tests. Your highlights are saved to your account.</p>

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
