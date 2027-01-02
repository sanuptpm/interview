import { Link } from 'react-router-dom'
import { slug } from '../lib/levels.js'
import { groupPages } from '../lib/topicGroups.js'
import { noteTopics } from '../lib/noteTopics.js'
import UserMenu from '../components/UserMenu.jsx'
import MyHighlights from '../components/MyHighlights.jsx'
import cssTopics from './topics/cssTopics.js'
import jsBasicsTopics from './topics/jsBasicsTopics.js'
import javascriptTopics from './topics/javascriptTopics.js'
import typescriptTopics from './topics/typescriptTopics.js'
import reactTopics from './topics/reactTopics.js'
import angularTopics from './topics/angularTopics.js'
import javaTopics from './topics/javaTopics.js'
import springTopics from './topics/springTopics.js'
import pythonTopics from './topics/pythonTopics.js'
import aiMlTopics from './topics/aiMlTopics.js'
import mcqTopics from './topics/mcqTopics.js'
import genaiTopics from './topics/genaiTopics.js'
import fastapiTopics from './topics/fastapiTopics.js'
import databaseTopics from './topics/databaseTopics.js'
import gitTopics from './topics/gitTopics.js'
import dockerTopics from './topics/dockerTopics.js'
import awsTopics from './topics/awsTopics.js'
import awsStudyTopics from './topics/awsStudyTopics.js'
import awsExamTopics from './topics/awsExamTopics.js'

const noteFiles = import.meta.glob('./notes/*Notes.js', { eager: true })

// Sub-topics of a topic's short notes, read from the notes themselves
const noteListOf = ({ name }) =>
  name
    ? noteFiles[`./notes/${name}Notes.js`].sections.map(({ topic, notes }) => ({
        topic,
        questions: notes.map((note) => note.title),
      }))
    : awsStudyTopics

// Every question page and its sub-topic lists. `prefix` matches the idPrefix the
// page uses for its anchors (the JavaScript page has two lists).
const questionPages = [
  {
    title: 'Short Notes',
    path: '/notes',
    unit: 'notes',
    // One line for each topic, opening its notes page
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
  { title: 'MCQ Practice', path: '/mcq', lists: [{ prefix: '', topics: mcqTopics }] },
  { title: 'GenAI & RAG', path: '/genai-rag-questions', lists: [{ prefix: '', topics: genaiTopics }] },
  { title: 'CSS', path: '/css-questions', lists: [{ prefix: '', topics: cssTopics }] },
  {
    title: 'JavaScript',
    path: '/javascript',
    lists: [
      { label: 'Basics', prefix: 'b-', topics: jsBasicsTopics },
      { label: 'Interview questions', prefix: 'q-', topics: javascriptTopics },
    ],
  },
  { title: 'TypeScript', path: '/typescript-questions', lists: [{ prefix: '', topics: typescriptTopics }] },
  { title: 'React', path: '/react-questions', lists: [{ prefix: '', topics: reactTopics }] },
  { title: 'Angular', path: '/angular-questions', lists: [{ prefix: '', topics: angularTopics }] },
  { title: 'Java', path: '/java-questions', lists: [{ prefix: '', topics: javaTopics }] },
  { title: 'Spring Boot', path: '/spring-boot-questions', lists: [{ prefix: '', topics: springTopics }] },
  { title: 'Python', path: '/python-questions', lists: [{ prefix: '', topics: pythonTopics }] },
  { title: 'AI/ML', path: '/ai-ml-questions', lists: [{ prefix: '', topics: aiMlTopics }] },
  { title: 'FastAPI', path: '/fastapi-questions', lists: [{ prefix: '', topics: fastapiTopics }] },
  { title: 'Database', path: '/database-questions', lists: [{ prefix: '', topics: databaseTopics }] },
  { title: 'Git', path: '/git-questions', lists: [{ prefix: '', topics: gitTopics }] },
  { title: 'Docker', path: '/docker-questions', lists: [{ prefix: '', topics: dockerTopics }] },
  { title: 'AWS', path: '/aws-questions', lists: [{ prefix: '', topics: awsTopics }] },
  { title: 'AWS Study Guide', path: '/aws-study', lists: [{ prefix: '', topics: awsStudyTopics }] },
  { title: 'AWS Practice Test', path: '/aws-exam', lists: [{ prefix: '', topics: awsExamTopics }] },
]

// Short notes have the same sub-topics as the questions, so each line also links to its notes.
// (AWS has its own study guide box.)
const pages = questionPages.map((page) => ({
  ...page,
  notesPath: noteTopics.find((item) => item.name && item.questions === page.path)?.path,
}))

const groups = groupPages(pages)

// Pages where text can be highlighted
const highlightPages = [
  ...questionPages,
  ...noteTopics.filter((item) => item.name).map((item) => ({ title: item.title + ' notes', path: item.path })),
]

const countOf = (lists) =>
  lists.reduce((sum, list) => sum + list.topics.reduce((n, t) => n + t.questions.length, 0), 0)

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
        <p className="mt-2 text-slate-500">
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
                  className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700 hover:bg-indigo-100"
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
              className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-700 hover:bg-amber-100"
            >
              Coding Programs
            </a>
          </div>
        </div>

        {groups.map((group) => (
          <div key={group.title} className="mt-10">
            <h2 className="border-b border-slate-200 pb-2 text-xl font-bold">{group.title}</h2>
            <div className="mt-4 grid gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,26rem),1fr))]">
              {group.pages.map((page) => (
                <section
                  key={page.path}
                  id={slug(page.title)}
                  className="scroll-mt-4 rounded-2xl border border-slate-200 p-5 shadow-sm"
                >
                  <h3 className="flex items-baseline justify-between">
                    <Link to={page.path} className="text-lg font-semibold hover:text-indigo-600">
                      {page.title}
                    </Link>
                    <span className="text-sm text-slate-400">{countOf(page.lists)} {page.unit || 'questions'}</span>
                  </h3>

                  {page.lists.map((list) => (
                    <div key={list.prefix + (list.label || '')} className="mt-3">
                      {list.label && (
                        <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                          {list.label}
                        </p>
                      )}
                      <ul className="mt-1 grid gap-x-4 grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))]">
                        {list.topics.map(({ topic, questions, to }) => (
                          <li key={topic} className="flex items-start gap-1">
                            <Link
                              to={to || { pathname: page.path, hash: '#' + list.prefix + slug(topic) }}
                              className="flex min-w-0 flex-1 justify-between gap-2 rounded px-1 py-1 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                            >
                              <span>{topic}</span>
                              <span className="text-slate-400">{questions.length}</span>
                            </Link>
                            {page.notesPath && (
                              <Link
                                to={{ pathname: page.notesPath, hash: '#' + slug(topic) }}
                                aria-label={`Short notes: ${page.title}, ${topic}`}
                                className="rounded bg-teal-50 px-1.5 py-0.5 text-xs leading-5 text-teal-700 hover:bg-teal-100"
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
            className="scroll-mt-4 rounded-2xl border border-slate-200 p-5 shadow-sm"
          >
            <h2 className="flex items-baseline justify-between">
              <span className="text-lg font-semibold">Coding Programs</span>
              <span className="text-sm text-slate-400">{programs.length} programs</span>
            </h2>
            <ul className="mt-3 space-y-1">
              {programs.map((program) => (
                <li key={program.path}>
                  <Link
                    to={program.path}
                    className="block rounded px-1 py-1 text-sm hover:bg-slate-50"
                  >
                    <span className="font-medium text-slate-700 hover:text-indigo-600">
                      {program.title}
                    </span>
                    <span className="block text-xs text-slate-400">{program.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export default TopicsIndex
