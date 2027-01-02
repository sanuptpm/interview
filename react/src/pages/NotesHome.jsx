import { Link } from 'react-router-dom'
import { noteTopics } from '../lib/noteTopics.js'
import { groupPages } from '../lib/topicGroups.js'

// Same groups as the home page: they are found by the path of the interview page
const groups = groupPages(noteTopics.map((topic) => ({ ...topic, path: topic.questions, notes: topic.path })))

// Lists the short notes of every topic.
function NotesHome() {
  return (
    <div className="px-4 py-6 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Short Notes</h1>
      <p className="mt-1 text-sm text-slate-500">
        Tables, key facts, small examples, tips and easy memory tricks for quick revision before an interview. Choose a topic.
      </p>
      {groups.map((group) => (
        <section key={group.title} className="mt-6">
          <h2 className="border-b border-slate-200 pb-2 font-semibold text-slate-700">{group.title}</h2>
          <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-3">
            {group.pages.map((page) => (
              <Link
                key={page.notes}
                to={page.notes}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-800 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600"
              >
                {page.title}
                <span className="text-slate-300">→</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default NotesHome
