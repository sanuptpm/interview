import { Link } from 'react-router-dom'
import { slug } from '../lib/levels.js'
import { groupPages } from '../lib/topicGroups.js'
import { noteTopics } from '../lib/noteTopics.js'
import { countOf, questionPages } from '../lib/questionIndex.js'
import { accentOf } from '../lib/topicLook.js'
import { RowList, TopicIcon, TopicRow } from '../components/TopicRow.jsx'
import awsStudyTopics from './topics/awsStudyTopics.js'
import UserMenu from '../components/UserMenu.jsx'
import MyHighlights from '../components/MyHighlights.jsx'

const noteFiles = import.meta.glob('./notes/*Notes.js', { eager: true })

// Sub-topics of a topic's short notes, read from the notes themselves
const noteListOf = ({ name }) =>
  name
    ? noteFiles[`./notes/${name}Notes.js`].sections.map(({ topic, notes }) => ({
        topic,
        questions: notes.map((note) => note.title),
      }))
    : awsStudyTopics

// Short Notes first: one line for each topic, opening its notes page
const indexPages = [
  {
    title: 'Short Notes',
    path: '/notes',
    unit: 'notes',
    lists: [
      {
        prefix: '',
        topics: noteTopics.map((item) => ({
          topic: item.title,
          questions: noteListOf(item).flatMap((list) => list.questions),
          to: item.path,
        })),
      },
    ],
  },
  ...questionPages,
]

// Short notes have the same sub-topics as the questions, so each line also links to its notes.
// (AWS has its own study guide box.)
const pages = indexPages.map((page) => ({
  ...page,
  notesPath: noteTopics.find((item) => item.name && item.questions === page.path)?.path,
}))

const groups = groupPages(pages)

// Pages where text can be highlighted
const highlightPages = [
  ...questionPages,
  ...noteTopics.filter((item) => item.name).map((item) => ({ title: item.title + ' notes', path: item.path })),
]

// One page that lists every topic and its sub-topics, linking straight to each section,
// plus the coding programs. `programs` is the program list from App.jsx (group: 'program').
function TopicsIndex({ programs = [] }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-[1800px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="text-sm text-slate-500 hover:text-slate-900">
            ← Home
          </Link>
          <UserMenu />
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">Index</h1>
        <p className="mt-2 text-slate-600">
          Every topic and sub-topic. Click one to jump straight to it.
        </p>

        <MyHighlights pages={highlightPages} />

        {/* Quick links to each topic below */}
        <div className="mt-6 space-y-2">
          {groups.map((group) => (
            <div key={group.title} className="flex flex-wrap items-center gap-2">
              <span className="w-44 text-sm font-semibold text-slate-500 max-sm:w-full">{group.title}</span>
              {group.pages.map((page) => (
                <a
                  key={page.path}
                  href={'#' + slug(page.title)}
                  style={accentOf(page.path)}
                  className="rounded-full bg-(--accent-soft) px-3 py-1 text-sm font-medium text-(--accent) hover:underline"
                >
                  {page.title}
                </a>
              ))}
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-44 text-sm font-semibold text-slate-500 max-sm:w-full">Programs</span>
            <a
              href="#coding-programs"
              className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 hover:underline"
            >
              Coding Programs
            </a>
          </div>
        </div>

        {groups.map((group) => (
          <div key={group.title} className="mt-10">
            <h2 className="border-b border-slate-200 pb-2 text-xl font-bold">{group.title}</h2>
            <div className="mt-6 grid gap-x-12 gap-y-10 grid-cols-[repeat(auto-fit,minmax(min(100%,26rem),1fr))]">
              {group.pages.map((page) => (
                <section
                  key={page.path}
                  id={slug(page.title)}
                  style={accentOf(page.path)}
                  className="scroll-mt-4"
                >
                  <h3 className="flex items-center gap-3">
                    <TopicIcon path={page.path} />
                    <Link to={page.path} className="flex-1 text-lg font-bold hover:text-(--accent)">
                      {page.title}
                    </Link>
                    <span className="text-sm text-slate-600">{countOf(page.lists)} {page.unit || 'questions'}</span>
                  </h3>

                  {page.lists.map((list) => (
                    <div key={list.prefix + (list.label || '')} className="mt-3">
                      {list.label && (
                        <p className="text-sm font-semibold text-slate-900">
                          {list.label}
                        </p>
                      )}
                      <ul className="mt-1 grid gap-x-6 grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))]">
                        {list.topics.map(({ topic, questions, to }) => (
                          <li key={topic} className="flex items-start gap-1">
                            <Link
                              to={to || { pathname: page.path, hash: '#' + list.prefix + slug(topic) }}
                              className="flex min-w-0 flex-1 justify-between gap-2 rounded px-1 py-1 text-slate-700 hover:bg-(--accent-soft) hover:text-(--accent)"
                            >
                              <span>{topic}</span>
                              <span className="text-sm leading-6 text-slate-500">{questions.length}</span>
                            </Link>
                            {page.notesPath && (
                              <Link
                                to={{ pathname: page.notesPath, hash: '#' + slug(topic) }}
                                aria-label={`Short notes: ${page.title}, ${topic}`}
                                className="px-1 py-1 text-sm leading-6 text-(--accent) hover:underline"
                              >
                                Notes
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-10">
          <section
            id="coding-programs"
            className="scroll-mt-4"
          >
            <h2 className="border-b border-slate-200 pb-2 text-xl font-bold">Coding Programs</h2>
            <RowList>
              {programs.map((program) => (
                <TopicRow key={program.path} to={program.path} title={program.title} text={program.description} />
              ))}
            </RowList>
          </section>
        </div>
      </div>
    </div>
  )
}

export default TopicsIndex
