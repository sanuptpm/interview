import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock.jsx'
import { slug } from '../lib/levels.js'
import { questions } from './mcqData.js'

const MIXED_SIZE = 20
const STORAGE_KEY = 'mcq-answers'
const LETTERS = ['A', 'B', 'C', 'D']

const topics = [...new Set(questions.map((item) => item.topic))].map((name) => ({
  name,
  id: slug(name),
  items: questions.filter((item) => item.topic === name),
}))
const subTopicCount = topics.reduce((sum, topic) => sum + new Set(topic.items.map((item) => item.sub)).size, 0)

// Answers are { [question]: index of the chosen option }, kept in this browser.
function loadAnswers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

function pickMixed() {
  const pool = [...questions]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, MIXED_SIZE)
}

const scoreOf = (items, answers) => {
  const answered = items.filter((item) => answers[item.q] !== undefined)
  const correct = answered.filter((item) => answers[item.q] === item.answer).length
  return { answered: answered.length, correct, wrong: answered.length - correct }
}

function Question({ item, number, chosen, onChoose, showTopic }) {
  const done = chosen !== undefined
  const right = chosen === item.answer

  const styleOf = (index) => {
    if (!done) return 'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50'
    if (index === item.answer) return 'border-emerald-400 bg-emerald-50 text-emerald-900'
    if (index === chosen) return 'border-rose-300 bg-rose-50 text-rose-900'
    return 'border-slate-200 text-slate-400'
  }

  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5" data-print-card>
      <p className="text-xs font-medium text-slate-400">
        {showTopic ? `${item.topic} · ${item.sub} · ` : ''}
        {item.level}
      </p>
      <h3 id={'mcq-' + number} className="mt-1 font-semibold text-slate-900">
        {number}. {item.q}
      </h3>
      {item.code && <CodeBlock code={item.code} language={item.lang === 'jsx' ? 'javascript' : item.lang === 'ts' ? 'typescript' : item.lang} className="mt-3" />}

      <div role="group" aria-labelledby={'mcq-' + number} className="mt-3 grid gap-2 lg:grid-cols-2">
        {item.options.map((option, index) => (
          <button
            key={option}
            type="button"
            disabled={done}
            onClick={() => onChoose(index)}
            className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition ${styleOf(index)}`}
          >
            <span className="font-semibold">{LETTERS[index]}</span>
            <span className="min-w-0 flex-1 break-words">{option}</span>
            {done && index === item.answer && <span className="font-semibold">✓ Correct</span>}
            {done && index === chosen && !right && <span className="font-semibold">✗ Your answer</span>}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {done && (
          <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
            <strong className={right ? 'text-emerald-700' : 'text-rose-700'}>
              {right ? 'Right. ' : `Not quite. The answer is ${LETTERS[item.answer]}. `}
            </strong>
            {item.why}
          </p>
        )}
      </div>
    </li>
  )
}

// showTopic: a mix of topics, so each question names its topic instead of using headings.
function Quiz({ title, items: allItems, answers, onChoose, onClear, onNew, showTopic }) {
  const [sub, setSub] = useState('')
  const subs = [...new Set(allItems.map((item) => item.sub))]
  const items = sub ? allItems.filter((item) => item.sub === sub) : allItems
  const { answered, correct, wrong } = scoreOf(items, answers)
  const finished = answered === items.length
  const top = useRef(null)
  // Braces matter: newer browsers return a Promise here, and an effect must not return one
  const toTop = () => {
    top.current?.scrollIntoView()
  }
  useEffect(toTop, [])

  const button = 'rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50'

  return (
    <div className="mx-auto max-w-4xl" ref={top}>
      <Link to="/mcq" className="text-sm text-slate-500 hover:text-indigo-600">← All topics</Link>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">{title}</h1>

      <div className="sticky top-0 z-10 mt-3 border-b border-slate-200 bg-white/95 py-3 backdrop-blur md:top-0" data-print-hide>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="text-slate-600">{answered} of {items.length} answered</span>
          <span className="font-medium text-emerald-700">{correct} right</span>
          <span className="font-medium text-rose-700">{wrong} wrong</span>
          <div className="ml-auto flex gap-2">
            {wrong > 0 && (
              <button type="button" className={button} onClick={() => onClear(items.filter((i) => answers[i.q] !== undefined && answers[i.q] !== i.answer))}>
                Retry wrong ones
              </button>
            )}
            {onNew ? (
              <button type="button" className={button} onClick={() => { onNew(); toTop() }}>New test</button>
            ) : (
              answered > 0 && (
                <button type="button" className={button} onClick={() => { onClear(items); toTop() }}>Start again</button>
              )
            )}
          </div>
        </div>
        {!showTopic && (
          <label className="mt-3 flex flex-col gap-1.5 text-sm font-medium text-slate-600 sm:flex-row sm:items-center sm:gap-3">
            Sub-topic
            <span className="relative block w-full sm:w-96">
              <select
                value={sub}
                onChange={(e) => {
                  setSub(e.target.value)
                  toTop()
                }}
                className="w-full cursor-pointer appearance-none truncate rounded-lg border border-slate-300 bg-white py-2 pr-10 pl-3 text-base font-medium text-slate-800 shadow-sm transition hover:border-indigo-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none sm:text-sm"
              >
                <option value="">All sub-topics ({allItems.length})</option>
                {subs.map((name) => (
                  <option key={name} value={name}>
                    {name} ({allItems.filter((item) => item.sub === name).length})
                  </option>
                ))}
              </select>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500">
                <path d="m5 7.5 5 5 5-5" />
              </svg>
            </span>
          </label>
        )}
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
          <div className="h-full bg-indigo-500 transition-all" style={{ width: (answered / items.length) * 100 + '%' }} />
        </div>
      </div>

      <ol className="mt-4 space-y-4">
        {items.map((item, index) => (
          <Fragment key={item.q}>
            {!showTopic && item.sub !== items[index - 1]?.sub && (
              <li className="pt-3">
                <h2 className="text-sm font-semibold text-indigo-600">{item.sub}</h2>
              </li>
            )}
            <Question
              item={item}
              number={index + 1}
              chosen={answers[item.q]}
              onChoose={(option) => onChoose(item, option)}
              showTopic={showTopic}
            />
          </Fragment>
        ))}
      </ol>

      {finished && (
        <div role="status" className="mt-6 rounded-xl bg-indigo-50 p-5 text-center text-indigo-950">
          <p className="text-xl font-bold">Your score: {correct} / {items.length}</p>
          <p className="mt-1 text-sm">
            {wrong === 0 ? 'All correct. Try another one.' : 'Read the explanations, then use “Retry wrong ones”.'}
          </p>
        </div>
      )}
    </div>
  )
}

function MixedTest() {
  const [items, setItems] = useState(pickMixed)
  const [answers, setAnswers] = useState({})
  return (
    <Quiz
      title="Mixed test"
      items={items}
      answers={answers}
      showTopic
      onChoose={(item, option) => setAnswers({ ...answers, [item.q]: option })}
      onClear={(list) => setAnswers(Object.fromEntries(Object.entries(answers).filter(([q]) => !list.some((i) => i.q === q))))}
      onNew={() => {
        setItems(pickMixed())
        setAnswers({})
      }}
    />
  )
}

// /mcq shows the topics; /mcq#java opens one topic; /mcq#mixed is a random test.
function McqPractice() {
  const id = useLocation().hash.slice(1)
  const [answers, setAnswers] = useState(loadAnswers)
  const save = (next) => {
    setAnswers(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // storage is full or blocked: the quiz still works, only the progress is not kept
    }
  }
  const topic = topics.find((t) => t.id === id)

  if (id === 'mixed') return <div className="p-4"><MixedTest /></div>

  if (topic) {
    return (
      <div className="p-4">
        <Quiz
          key={topic.id}
          title={topic.name + ' MCQ'}
          items={topic.items}
          answers={answers}
          onChoose={(item, option) => save({ ...answers, [item.q]: option })}
          onClear={(list) => {
            const next = { ...answers }
            list.forEach((item) => delete next[item.q])
            save(next)
          }}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl p-4">
      <h1 className="text-2xl font-bold text-slate-900">MCQ Practice</h1>
      <p className="mt-1 text-sm text-slate-500">
        {questions.length} multiple-choice questions covering all {subTopicCount} sub-topics on this site. Choose a topic, pick an answer and read why it is right.
      </p>

      <Link to="/mcq#mixed" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-indigo-600 p-5 text-white hover:bg-indigo-500">
        <span>
          <span className="block text-lg font-semibold">Mixed test</span>
          <span className="text-sm text-indigo-100">{MIXED_SIZE} random questions from all topics</span>
        </span>
        <span className="font-semibold">Start →</span>
      </Link>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t) => {
          const { answered, correct } = scoreOf(t.items, answers)
          return (
            <li key={t.id}>
              <Link to={'/mcq#' + t.id} className="block rounded-xl border border-slate-200 p-4 shadow-sm transition hover:border-indigo-300 hover:shadow-md">
                <span className="font-semibold text-slate-900">{t.name}</span>
                <span className="mt-1 block text-sm text-slate-500">
                  {answered ? `${answered} of ${t.items.length} answered, ${correct} right` : `${t.items.length} questions`}
                </span>
                <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                  <span className="block h-full bg-emerald-500" style={{ width: (correct / t.items.length) * 100 + '%' }} />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default McqPractice
