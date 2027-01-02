import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import UserMenu from './components/UserMenu.jsx'
import RequireLogin from './components/RequireLogin.jsx'
import HighlightToolbar from './components/HighlightToolbar.jsx'
import { RowList, TopicIcon, TopicRow } from './components/TopicRow.jsx'
import { highlightLines } from './lib/highlight.js'
import { groupPages } from './lib/topicGroups.js'
import { listsOf, noteTopics, notesPathOf } from './lib/noteTopics.js'
import { accentOf } from './lib/topicLook.js'
import TryIt from './tryit/TryIt.jsx'
import TryItButton from './tryit/TryItButton.jsx'
import postSearchSource from './pages/PostSearch.jsx?raw'
import bubbleSortSource from './pages/BubbleSort.jsx?raw'
import stringReverseSource from './pages/StringReverse.jsx?raw'
import palindromeSource from './pages/Palindrome.jsx?raw'
import reduxCounterSource from './pages/ReduxCounter.jsx?raw'
import reduxStoreSource from './pages/reduxCounter/store.js?raw'
import reduxSliceSource from './pages/reduxCounter/counterSlice.js?raw'
import reduxComponentSource from './pages/reduxCounter/Counter.jsx?raw'
import zqAppSource from './pages/ZustandQuery.jsx?raw'
import zqStoreSource from './pages/zustandQuery/useFilterStore.js?raw'
import zqApiSource from './pages/zustandQuery/postsApi.js?raw'
import zqListSource from './pages/zustandQuery/PostList.jsx?raw'

// Each page is loaded only when it is opened, to keep the first load small.
const TopicsIndex = lazy(() => import('./pages/TopicsIndex.jsx'))
const PostSearch = lazy(() => import('./pages/PostSearch.jsx'))
const BubbleSort = lazy(() => import('./pages/BubbleSort.jsx'))
const StringReverse = lazy(() => import('./pages/StringReverse.jsx'))
const Palindrome = lazy(() => import('./pages/Palindrome.jsx'))
const ReduxCounter = lazy(() => import('./pages/ReduxCounter.jsx'))
const ZustandQuery = lazy(() => import('./pages/ZustandQuery.jsx'))
const CssQuestions = lazy(() => import('./pages/CssQuestions.jsx'))
const JavaScript = lazy(() => import('./pages/JavaScript.jsx'))
const TypeScriptQuestions = lazy(() => import('./pages/TypeScriptQuestions.jsx'))
const ReactQuestions = lazy(() => import('./pages/ReactQuestions.jsx'))
const AngularQuestions = lazy(() => import('./pages/AngularQuestions.jsx'))
const PythonQuestions = lazy(() => import('./pages/PythonQuestions.jsx'))
const McqPractice = lazy(() => import('./pages/McqPractice.jsx'))
const JavaQuestions = lazy(() => import('./pages/JavaQuestions.jsx'))
const SpringQuestions = lazy(() => import('./pages/SpringQuestions.jsx'))
const FastApiQuestions = lazy(() => import('./pages/FastApiQuestions.jsx'))
const DatabaseQuestions = lazy(() => import('./pages/DatabaseQuestions.jsx'))
const GitQuestions = lazy(() => import('./pages/GitQuestions.jsx'))
const DockerQuestions = lazy(() => import('./pages/DockerQuestions.jsx'))
const AwsQuestions = lazy(() => import('./pages/AwsQuestions.jsx'))
const AwsExam = lazy(() => import('./pages/AwsExam.jsx'))
const AwsStudy = lazy(() => import('./pages/AwsStudy.jsx'))
const NotesHome = lazy(() => import('./pages/NotesHome.jsx'))
const AiMlQuestions = lazy(() => import('./pages/AiMlQuestions.jsx'))
const GenAiQuestions = lazy(() => import('./pages/GenAiQuestions.jsx'))

// Add each new page here: it shows up on the home page and gets its own route.
// mcq: the page's topic on the MCQ page (/mcq#<mcq>), for the link in the header.
// badge: what a coding program shows.
// A question page also goes in a topic group (lib/topicGroups.js), and gets a color and
// icon (lib/topicLook.js) and its sub-topics for the Index and the search (lib/questionIndex.js).
// group: 'questions' (interview Q&A) or 'program' (coding program with its code shown).
// Import the file a second time with `?raw` to show its code beside the output.
// Leave out `source` for question-and-answer pages: they show full width with no code pane.
// Multi-file programs use `files: [{ name, code, sandpack }]` instead of `source`.
const programs = [
  {
    path: '/post-search',
    group: 'program',
    badge: 'React',
    title: 'Post Search',
    description: 'Fetch posts from an API and filter them with a debounced search.',
    component: PostSearch,
    source: postSearchSource,
  },
  {
    path: '/bubble-sort',
    group: 'program',
    badge: 'Algorithm',
    title: 'Bubble Sort',
    description: 'Sort an array of numbers with bubble sort.',
    component: BubbleSort,
    source: bubbleSortSource,
  },
  {
    path: '/string-reverse',
    group: 'program',
    badge: 'String',
    title: 'String Reverse',
    description: 'Reverse a string with a loop.',
    component: StringReverse,
    source: stringReverseSource,
  },
  {
    path: '/palindrome',
    group: 'program',
    badge: 'String',
    title: 'Palindrome',
    description: 'Check whether words read the same forwards and backwards.',
    component: Palindrome,
    source: palindromeSource,
  },
  {
    path: '/redux-counter',
    group: 'program',
    badge: 'Redux',
    title: 'Redux Toolkit Counter',
    description: 'Full Redux Toolkit flow: slice, store, Provider, useSelector and useDispatch.',
    component: ReduxCounter,
    // Multi-file program: shown in this order. `sandpack` is the file's path in the Try-it editor.
    files: [
      { name: 'reduxCounter/counterSlice.js', code: reduxSliceSource, sandpack: '/reduxCounter/counterSlice.js' },
      { name: 'reduxCounter/store.js', code: reduxStoreSource, sandpack: '/reduxCounter/store.js' },
      { name: 'reduxCounter/Counter.jsx', code: reduxComponentSource, sandpack: '/reduxCounter/Counter.js' },
      { name: 'ReduxCounter.jsx (App)', code: reduxCounterSource, sandpack: '/App.js' },
    ],
  },
  {
    path: '/zustand-tanstack-query',
    group: 'program',
    badge: 'Zustand',
    title: 'Zustand + TanStack Query',
    description: 'Client state in Zustand, server state in TanStack Query: filter, fetch, cache and add posts (jsonplaceholder API).',
    component: ZustandQuery,
    files: [
      { name: 'zustandQuery/useFilterStore.js', code: zqStoreSource, sandpack: '/zustandQuery/useFilterStore.js' },
      { name: 'zustandQuery/postsApi.js', code: zqApiSource, sandpack: '/zustandQuery/postsApi.js' },
      { name: 'zustandQuery/PostList.jsx', code: zqListSource, sandpack: '/zustandQuery/PostList.js' },
      { name: 'ZustandQuery.jsx (App)', code: zqAppSource, sandpack: '/App.js' },
    ],
  },
  {
    path: '/notes',
    group: 'questions',
    title: 'Short Notes',
    description: 'Quick revision for every topic: comparison tables, key facts, small examples and easy memory tricks.',
    component: NotesHome,
  },
  {
    path: '/mcq',
    group: 'questions',
    title: 'MCQ Practice',
    description: 'Multiple-choice questions for every topic, with your score and an explanation for each answer.',
    component: McqPractice,
  },
  {
    path: '/genai-rag-questions',
    mcq: 'genai-and-rag',
    group: 'questions',
    title: 'GenAI & RAG Interview Questions',
    description: 'RAG pipelines, ingestion, chunking, pgvector, tool calling, MCP, hallucination and evaluation.',
    component: GenAiQuestions,
  },
  {
    path: '/css-questions',
    mcq: 'css',
    group: 'questions',
    title: 'CSS Interview Questions',
    description: 'Box model, flexbox, grid, position, specificity and more, with live examples.',
    component: CssQuestions,
  },
  {
    path: '/javascript',
    mcq: 'javascript',
    group: 'questions',
    title: 'JavaScript Interview Questions',
    description: 'Basics (let/const, arrow functions, spread, map, filter...) and interview questions with live output.',
    component: JavaScript,
  },
  {
    path: '/typescript-questions',
    mcq: 'typescript',
    group: 'questions',
    title: 'TypeScript Interview Questions',
    description: 'Types, interfaces, generics, utility types, narrowing and TypeScript with React.',
    component: TypeScriptQuestions,
  },
  {
    path: '/react-questions',
    mcq: 'react',
    group: 'questions',
    title: 'React Interview Questions',
    description: 'From JSX and props to hooks, performance and patterns, with live demos.',
    component: ReactQuestions,
  },
  {
    path: '/angular-questions',
    mcq: 'angular',
    group: 'questions',
    title: 'Angular Interview Questions',
    description: 'Components, signals, RxJS, DI, routing, forms and modern Angular (standalone, @if/@for, zoneless).',
    component: AngularQuestions,
  },
  {
    path: '/java-questions',
    mcq: 'java',
    group: 'questions',
    title: 'Java Interview Questions',
    description: 'Java basics for beginners, OOP, collections, exceptions, streams, threads and coding problems.',
    component: JavaQuestions,
  },
  {
    path: '/spring-boot-questions',
    mcq: 'spring-boot',
    group: 'questions',
    title: 'Spring Boot Interview Questions',
    description: 'Spring Boot basics, dependency injection, REST APIs, JPA, security, testing and coding tasks.',
    component: SpringQuestions,
  },
  {
    path: '/python-questions',
    mcq: 'python',
    group: 'questions',
    title: 'Python Interview Questions',
    description: 'From basics to decorators, generators, OOP and coding problems.',
    component: PythonQuestions,
  },
  {
    path: '/fastapi-questions',
    mcq: 'fastapi',
    group: 'questions',
    title: 'FastAPI Interview Questions',
    description: 'Routes, Pydantic models, validation, dependencies, auth, async and testing.',
    component: FastApiQuestions,
  },
  {
    path: '/database-questions',
    mcq: 'database',
    group: 'questions',
    title: 'Database Interview Questions',
    description: 'SQL queries, joins, indexes, normalization, transactions and NoSQL.',
    component: DatabaseQuestions,
  },
  {
    path: '/git-questions',
    mcq: 'git',
    group: 'questions',
    title: 'Git Interview Questions',
    description: 'Commits, branches, merge vs rebase, resolving conflicts and undoing changes.',
    component: GitQuestions,
  },
  {
    path: '/docker-questions',
    mcq: 'docker',
    group: 'questions',
    title: 'Docker Interview Questions',
    description: 'Images, containers, Dockerfile, volumes, networks and Docker Compose.',
    component: DockerQuestions,
  },
  {
    path: '/aws-questions',
    mcq: 'aws',
    group: 'questions',
    title: 'AWS Interview Questions',
    description: 'EC2, S3, IAM, VPC, Lambda, RDS and deploying applications.',
    component: AwsQuestions,
  },
  {
    path: '/aws-study',
    group: 'questions',
    title: 'AWS Study Guide',
    description: 'Cloud Practitioner notes: comparison tables, key facts, exam tips and easy memory tricks.',
    component: AwsStudy,
  },
  {
    path: '/aws-exam',
    group: 'questions',
    title: 'AWS Practice Test',
    description: 'Six Cloud Practitioner tests, 390 questions, with an explanation for every option.',
    component: AwsExam,
  },
  {
    path: '/ai-ml-questions',
    mcq: 'ai-ml',
    group: 'questions',
    title: 'AI/ML Interview Questions',
    description: 'ML basics, model evaluation, common algorithms, deep learning and LLMs.',
    component: AiMlQuestions,
  },
]

// The short notes page of each topic (AWS has its own page in the list above)
const notePages = noteTopics
  .filter((topic) => topic.name)
  .map((topic) => ({
    ...topic,
    title: topic.title + ' Short Notes',
    questionsPath: topic.questions,
    mcq: programs.find((page) => page.path === topic.questions)?.mcq,
    component: lazy(async () => {
      const [{ default: ShortNotes }, { sections }, ...files] = await Promise.all([
        import('./pages/ShortNotes.jsx'),
        import(`./pages/notes/${topic.name}Notes.js`),
        ...listsOf(topic).map(({ file }) => import(`./pages/topics/${file}Topics.js`)),
      ])
      const lists = listsOf(topic).map(({ prefix }, index) => ({ prefix, topics: files[index].default }))
      return { default: () => <ShortNotes title={topic.title} questionsPath={topic.questions} sections={sections} lists={lists} /> }
    }),
  }))

function Group({ title, children }) {
  return (
    <section>
      <h2 className="border-b-2 border-slate-900 pb-2 text-lg font-bold">{title}</h2>
      <RowList>{children}</RowList>
    </section>
  )
}

const MAX_RESULTS = 30

function Home() {
  const [query, setQuery] = useState('')
  // Every question title, loaded after the page shows: for the counts and the search
  const [index, setIndex] = useState(null)
  useEffect(() => {
    import('./lib/questionIndex.js').then(setIndex)
  }, [])
  const searching = query.trim() !== ''
  const results = searching && index ? index.searchQuestions(query) : []

  const infoOf = ({ path }) => {
    if (path === '/notes') return noteTopics.length + ' topics'
    return index && `${index.counts[path]} ${path === '/aws-study' ? 'notes' : 'questions'}`
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg font-bold text-indigo-600">SmAll Interview Cracker</p>
          <UserMenu />
        </div>
        <h1 className="mt-8 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Crack your next tech interview
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions, for example: closure"
            aria-label="Search all questions"
            className="w-full max-w-2xl rounded-lg border-2 border-slate-300 px-4 py-3 text-base outline-none placeholder:text-slate-500 focus:border-indigo-600"
          />
          <Link to="/index" className="font-semibold text-indigo-600 hover:underline">
            See all sub-topics
          </Link>
        </div>

        {searching ? (
          <div className="mt-8 max-w-4xl">
            <p role="status" className="text-slate-600">
              {!index
                ? 'Loading…'
                : results.length === 0
                  ? `Nothing found for “${query}”. Try fewer words.`
                  : results.length > MAX_RESULTS
                    ? `${results.length} questions found. Showing the first ${MAX_RESULTS}.`
                    : `${results.length} found`}
            </p>
            <RowList>
              {results.slice(0, MAX_RESULTS).map((item) => (
                <TopicRow key={item.to} to={item.to} look={item.path} title={item.title} text={item.place} />
              ))}
            </RowList>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] gap-x-12 gap-y-10">
            {groupPages(programs.filter((page) => page.group === 'questions')).map(({ title, pages }) => (
              <Group key={title} title={title}>
                {pages.map((page) => (
                  <TopicRow
                    key={page.path}
                    to={page.path}
                    title={page.title.replace(' Interview Questions', '')}
                    info={infoOf(page)}
                  />
                ))}
              </Group>
            ))}
            <Group title="Coding Programs">
              {programs
                .filter((page) => page.group === 'program')
                .map((page) => (
                  <TopicRow key={page.path} to={page.path} title={page.title} info={page.badge} />
                ))}
            </Group>
          </div>
        )}
      </div>
    </div>
  )
}

function CodeView({ source }) {
  const lines = highlightLines(source.trimEnd(), 'javascript')

  return (
    <pre className="code-theme p-4 font-mono text-[13px] leading-6">
      {lines.map((html, i) => (
        <div key={i} className="flex">
          <span className="w-10 shrink-0 pr-4 text-right text-slate-400 select-none">{i + 1}</span>
          <code
            className="whitespace-pre"
            dangerouslySetInnerHTML={{ __html: html || ' ' }}
          />
        </div>
      ))}
    </pre>
  )
}

function PaneLabel({ children }) {
  return (
    <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-slate-200 bg-white/90 px-4 py-2 text-xs font-semibold tracking-wider text-slate-500 uppercase backdrop-blur">
      {children}
    </div>
  )
}

function ProgramPage({ path, title, source, files, mcq, notesPath, questionsPath, Page }) {
  // "Try it" swaps the code + output view for a live editor of the same program
  const [editing, setEditing] = useState(false)
  // A program is one `source` file or several `files` (shown in order)
  const sources = files || (source ? [{ name: null, code: source }] : null)
  const sandpackFiles = files
    ? Object.fromEntries(files.map((file) => [file.sandpack, file.code]))
    : undefined

  return (
    <div style={accentOf(path)} className="flex h-screen flex-col bg-white max-md:h-auto print:block print:h-auto">
      <header data-print-hide className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-(--accent-line) bg-(--accent-soft) px-4 py-3 text-slate-900 sm:px-6">
        <Link
          to="/"
          className="text-slate-700 hover:text-(--accent) hover:underline"
        >
          ← Home
        </Link>
        <Link
          to="/index"
          className="text-slate-700 hover:text-(--accent) hover:underline"
        >
          Index
        </Link>
        <div className="flex items-center gap-3">
          <TopicIcon path={path} />
          <h1 className="text-lg font-bold">{title}</h1>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-x-5 gap-y-2">
          {notesPath && (
            <Link to={notesPath} className="font-semibold whitespace-nowrap text-(--accent) hover:underline">
              Short notes
            </Link>
          )}
          {questionsPath && (
            <Link to={questionsPath} className="font-semibold whitespace-nowrap text-(--accent) hover:underline">
              Interview questions
            </Link>
          )}
          {mcq && (
            <Link to={'/mcq#' + mcq} className="font-semibold whitespace-nowrap text-(--accent) hover:underline">
              Practice MCQ
            </Link>
          )}
          {sources && <TryItButton open={editing} onClick={() => setEditing(!editing)} />}
          <UserMenu />
        </div>
      </header>

      {editing && (
        <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">
          <TryIt kind="react" code={source} files={sandpackFiles} tailwind height={560} />
        </div>
      )}

      <div className={`grid min-h-0 flex-1 print:block ${sources ? 'md:grid-cols-2' : ''} ${editing ? 'hidden' : ''}`}>
        {sources && (
          <section className="min-w-0 overflow-auto border-r border-slate-200 bg-white max-md:max-h-[70vh] max-md:border-r-0 max-md:border-b">
            <PaneLabel>
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-red-400/80" />
                <span className="size-2.5 rounded-full bg-amber-400/80" />
                <span className="size-2.5 rounded-full bg-emerald-400/80" />
              </span>
              Program
            </PaneLabel>
            {sources.map((file) => (
              <div key={file.name || 'main'}>
                {file.name && (
                  <p className="border-y border-slate-200 bg-slate-50 px-4 py-1.5 font-mono text-xs font-semibold text-slate-600">
                    {file.name}
                  </p>
                )}
                <CodeView source={file.code} />
              </div>
            ))}
          </section>
        )}

        <section className="min-w-0 overflow-auto bg-white max-md:min-h-[50vh] print:overflow-visible">
          {sources && (
            <PaneLabel>
              <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
              Output
            </PaneLabel>
          )}
          <Suspense fallback={<p className="p-6 text-sm text-slate-500">Loading...</p>}>
            <Page />
          </Suspense>
        </section>
      </div>
    </div>
  )
}

function App() {
  return (
    <RequireLogin>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/index"
        element={
          <Suspense fallback={<p className="p-6 text-sm text-slate-500">Loading...</p>}>
            <TopicsIndex programs={programs.filter((p) => p.group === 'program')} />
          </Suspense>
        }
      />
      {[...programs, ...notePages].map(({ path, title, component, source, files, mcq, questionsPath }) => (
        <Route
          key={path}
          path={path}
          element={<ProgramPage path={path} title={title} source={source} files={files} mcq={mcq} notesPath={notesPathOf(path)} questionsPath={questionsPath} Page={component} />}
        />
      ))}
    </Routes>
    {/* Select answer text on any question page to highlight it */}
    <HighlightToolbar />
    </RequireLogin>
  )
}

export default App
