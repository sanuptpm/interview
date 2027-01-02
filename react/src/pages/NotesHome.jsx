import { RowList, TopicRow } from '../components/TopicRow.jsx'
import { noteTopics } from '../lib/noteTopics.js'
import { groupPages } from '../lib/topicGroups.js'

// Same groups as the home page: they are found by the path of the interview page
const groups = groupPages(noteTopics.map((topic) => ({ ...topic, path: topic.questions, notes: topic.path })))

// Lists the short notes of every topic.
function NotesHome() {
  return (
    <div className="px-4 py-6 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Short Notes</h1>
      <p className="mt-2 max-w-prose text-slate-600">
        Tables, key facts, small examples, tips and easy memory tricks for quick revision before an interview. Choose a topic.
      </p>
      <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-x-12 gap-y-10">
      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="border-b-2 border-slate-900 pb-2 text-lg font-bold">{group.title}</h2>
          <RowList>
            {group.pages.map((page) => (
              <TopicRow key={page.notes} to={page.notes} look={page.path} title={page.title} />
            ))}
          </RowList>
        </section>
      ))}
      </div>
    </div>
  )
}

export default NotesHome
