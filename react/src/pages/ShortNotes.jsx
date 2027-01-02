import { Link } from 'react-router-dom'
import LevelSections from '../components/LevelSections.jsx'
import Note from '../components/Note.jsx'
import { slug } from '../lib/levels.js'

// The short notes of one topic. sections: [{ topic, notes }] from pages/notes/<name>Notes.js
// lists: [{ prefix, topics }], the sub-topics and questions of the interview page. The notes use
// the same sub-topics, so each one can show which questions it covers.
function ShortNotes({ title, questionsPath, sections, lists }) {
  const questionCount = lists.flatMap((list) => list.topics).reduce((sum, item) => sum + item.questions.length, 0)
  const covered = (topic) =>
    lists.flatMap(({ prefix, topics }) =>
      topics.filter((item) => item.topic === topic).map((item) => ({ to: `${questionsPath}#${prefix}${slug(topic)}`, questions: item.questions }))
    )

  const notes = sections.flatMap((section) => section.notes)
  const topics = sections.map(({ topic, notes }) => ({ topic, questions: notes.map((note) => note.title) }))

  return (
    <div className="p-2">
      <h1 className="text-2xl font-bold text-slate-900">{title} Short Notes</h1>
      <p className="mt-1 text-sm text-slate-500">
        {notes.length} short notes for the {questionCount} questions of this topic. One note often answers several questions. For full answers, open the{' '}
        <Link to={questionsPath} className="font-medium text-indigo-600 hover:underline">{title} interview questions</Link>.
      </p>
      <LevelSections
        questions={notes}
        topics={topics}
        inOrder
        renderTopicInfo={(topic) => {
          const parts = covered(topic)
          const count = parts.reduce((sum, part) => sum + part.questions.length, 0)
          return (
            <details data-print-hide className="mb-3 text-sm text-slate-500">
              <summary className="cursor-pointer hover:text-indigo-600">Covers {count} interview questions</summary>
              {parts.map(({ to, questions }) => (
                <ul key={to} className="mt-2 ml-4 list-disc space-y-1 pl-2">
                  {questions.map((question) => (
                    <li key={question}>
                      <Link to={to} className="hover:text-indigo-600 hover:underline">{question}</Link>
                    </li>
                  ))}
                </ul>
              ))}
            </details>
          )
        }}
        renderItem={(item, number) => <Note key={item.title} number={number} {...item} />}
      />
    </div>
  )
}

export default ShortNotes
