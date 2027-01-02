import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { RowList, TopicRow } from '../components/TopicRow.jsx'
import { slug } from '../lib/levels.js'
import { DOMAINS, tests } from './awsExamData.js'

const STORAGE_KEY = 'aws-exam-answers'
const PASS = 70
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
const letterList = new Intl.ListFormat('en', { type: 'conjunction' })

// Answers are { [question]: [text of each chosen option] }, kept in this browser.
// An answer is final once it has as many options as the question asks for (item.pick).
function loadAnswers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

const isDone = (item, answers) => answers[item.q]?.length === item.pick
const isRight = (item, answers) =>
  isDone(item, answers) && item.options.every((option) => option.correct === answers[item.q].includes(option.text))

const scoreOf = (items, answers) => {
  const answered = items.filter((item) => isDone(item, answers)).length
  const correct = items.filter((item) => isRight(item, answers)).length
  return { answered, correct, wrong: answered - correct, percent: Math.round((correct / items.length) * 100) }
}

function Question({ item, number, answer, onAnswer }) {
  const [picked, setPicked] = useState([])
  const done = Boolean(answer)
  const chosen = answer || picked
  const right = done && item.options.every((option) => option.correct === answer.includes(option.text))
  const correctLetters = letterList.format(item.options.flatMap((option, index) => (option.correct ? LETTERS[index] : [])))

  const choose = (text) => {
    if (item.pick === 1) return onAnswer([text])
    if (picked.includes(text)) setPicked(picked.filter((other) => other !== text))
    else if (picked.length < item.pick) setPicked([...picked, text])
  }

  const styleOf = (option) => {
    const isChosen = chosen.includes(option.text)
    if (!done) return isChosen ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50'
    if (option.correct) return 'border-emerald-400 bg-emerald-50 text-emerald-950'
    return isChosen ? 'border-rose-300 bg-rose-50 text-rose-950' : 'border-slate-200 text-slate-700'
  }

  return (
    <li className="py-8" data-print-card>
      <p className="text-sm text-slate-600">{item.domain}</p>
      <h2 id={'exam-' + number} className="mt-1 text-lg leading-7 font-bold text-slate-900">
        {number}. {item.q}
        {item.pick > 1 && <span className="ml-1 font-normal text-indigo-600">(Choose {item.pick})</span>}
      </h2>

      <div role="group" aria-labelledby={'exam-' + number} className="mt-3 space-y-2">
        {item.options.map((option, index) => (
          <button
            key={option.text}
            type="button"
            disabled={done}
            aria-pressed={chosen.includes(option.text)}
            onClick={() => choose(option.text)}
            className={`flex w-full items-start gap-3 rounded-lg border px-3 py-3 text-left text-base transition ${styleOf(option)}`}
          >
            <span className="font-semibold">{LETTERS[index]}</span>
            <span className="min-w-0 flex-1 break-words">
              <span className={done && option.correct ? 'font-semibold' : ''}>{option.text}</span>
              {done && <span className="mt-1 block leading-relaxed text-slate-600">{option.why}</span>}
            </span>
            {done && (option.correct || chosen.includes(option.text)) && (
              <span className="shrink-0 font-semibold">
                {option.correct ? '✓ Correct' : '✗ Your answer'}
              </span>
            )}
          </button>
        ))}
      </div>

      {!done && item.pick > 1 && (
        <button
          type="button"
          disabled={picked.length !== item.pick}
          onClick={() => onAnswer(picked)}
          className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:bg-slate-200 disabled:text-slate-500"
        >
          Check answer ({picked.length} of {item.pick} chosen)
        </button>
      )}

      <div aria-live="polite">
        {done && (
          <p className="mt-3 rounded-lg bg-slate-50 p-4 text-base leading-7 text-slate-800">
            <strong className={right ? 'text-emerald-700' : 'text-rose-700'}>
              {right ? 'Right.' : `Not quite. The answer is ${correctLetters}.`}
            </strong>
            {item.note && <> {item.note}</>}
          </p>
        )}
      </div>
    </li>
  )
}

function Result({ items, answers }) {
  const { correct, percent } = scoreOf(items, answers)
  const passed = percent >= PASS
  const domains = DOMAINS.map((name) => ({ name, items: items.filter((item) => item.domain === name) })).filter((d) => d.items.length)
  return (
    <div role="status" className="mt-6 rounded-xl bg-indigo-50 p-5 text-indigo-950">
      <p className="text-xl font-bold">Your score: {correct} / {items.length} ({percent}%)</p>
      <p className="mt-1 text-sm">
        {passed ? 'This is a pass here.' : `You need ${PASS}% to pass here.`} The real exam uses a scaled score: 700 of 1,000.
      </p>
      <ul className="mt-4 space-y-1 text-sm">
        {domains.map((domain) => {
          const score = scoreOf(domain.items, answers)
          return (
            <li key={domain.name} className="flex justify-between gap-4">
              <span>{domain.name}</span>
              <span className="font-semibold">{score.correct} / {domain.items.length}</span>
            </li>
          )
        })}
      </ul>
      <Link to="/aws-study" className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline">Review the study guide →</Link>
    </div>
  )
}

function Exam({ test, startDomain, answers, save }) {
  const [domain, setDomain] = useState(startDomain)
  const items = domain ? test.questions.filter((item) => item.domain === domain) : test.questions
  const { answered, correct, wrong } = scoreOf(items, answers)
  const top = useRef(null)
  // Braces matter: newer browsers return a Promise here, and an effect must not return one
  const toTop = () => {
    top.current?.scrollIntoView()
  }
  useEffect(toTop, [])

  const clear = (list) => {
    const next = { ...answers }
    list.forEach((item) => delete next[item.q])
    save(next)
  }
  const button = 'rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50'

  return (
    <div className="mx-auto max-w-4xl" ref={top}>
      <Link to="/aws-exam" className="text-sm text-slate-500 hover:text-indigo-600">← AWS Practice Test</Link>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">AWS {test.title}</h1>

      <div className="sticky top-0 z-10 mt-3 border-b border-slate-200 bg-white/95 py-3 backdrop-blur" data-print-hide>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="text-slate-600">{answered} of {items.length} answered</span>
          <span className="font-medium text-emerald-700">{correct} right</span>
          <span className="font-medium text-rose-700">{wrong} wrong</span>
          <div className="ml-auto flex gap-2">
            {wrong > 0 && (
              <button type="button" className={button} onClick={() => clear(items.filter((i) => isDone(i, answers) && !isRight(i, answers)))}>
                Retry wrong ones
              </button>
            )}
            {answered > 0 && (
              <button
                type="button"
                className={button}
                onClick={() => {
                  if (!window.confirm(`Clear ${answered} answers and start again?`)) return
                  clear(items)
                  toTop()
                }}
              >
                Start again
              </button>
            )}
          </div>
        </div>
        <label className="mt-3 flex flex-col gap-1.5 text-sm font-medium text-slate-600 sm:flex-row sm:items-center sm:gap-3">
          Exam domain
          <span className="relative block w-full sm:w-96">
            <select
              value={domain}
              onChange={(e) => {
                setDomain(e.target.value)
                toTop()
              }}
              className="w-full cursor-pointer appearance-none truncate rounded-lg border border-slate-300 bg-white py-2 pr-10 pl-3 text-base font-medium text-slate-800 transition hover:border-indigo-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none sm:text-sm"
            >
              <option value="">Full exam ({test.questions.length})</option>
              {DOMAINS.map((name) => (
                <option key={name} value={name}>
                  {name} ({test.questions.filter((item) => item.domain === name).length})
                </option>
              ))}
            </select>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500">
              <path d="m5 7.5 5 5 5-5" />
            </svg>
          </span>
        </label>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
          <div className="h-full bg-(--accent) transition-all" style={{ width: (answered / items.length) * 100 + '%' }} />
        </div>
      </div>

      <ol className="mt-2 divide-y divide-slate-200">
        {items.map((item) => (
          <Question
            key={item.q}
            item={item}
            number={test.questions.indexOf(item) + 1}
            answer={isDone(item, answers) ? answers[item.q] : undefined}
            onAnswer={(choice) => save({ ...answers, [item.q]: choice })}
          />
        ))}
      </ol>

      {answered === items.length && <Result items={items} answers={answers} />}
    </div>
  )
}

// /aws-exam lists the tests; /aws-exam#test-4 opens one;
// /aws-exam#practice-test-4-cloud-concepts opens it at one exam domain (Index links).
function AwsExam() {
  const id = useLocation().hash.slice(1)
  const [answers, setAnswers] = useState(loadAnswers)
  const save = (next) => {
    setAnswers(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // storage is full or blocked: the exam still works, only the progress is not kept
    }
  }

  for (const test of tests) {
    const domain = DOMAINS.find((name) => slug(`${test.title}: ${name}`) === id)
    if (test.id === id || domain) {
      return (
        <div className="p-4">
          <Exam key={id} test={test} startDomain={domain || ''} answers={answers} save={save} />
        </div>
      )
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">AWS Practice Test</h1>
      <p className="mt-2 max-w-prose text-slate-600">
        {tests.length} full tests for the Cloud Practitioner exam. After each answer you see why it is right and why the other options are wrong.
        Your answers are saved in this browser.
      </p>
      <div className="mt-6">
        <RowList>
          <TopicRow to="/aws-study" title="Study guide" text="Short notes and comparison tables to read before the exam" />
          {tests.map((test) => {
            const { answered, correct } = scoreOf(test.questions, answers)
            return (
              <TopicRow
                key={test.id}
                to={'/aws-exam#' + test.id}
                look="/aws-exam"
                title={test.title}
                info={answered ? `${answered} of ${test.questions.length} answered, ${correct} right` : `${test.questions.length} questions`}
              />
            )
          })}
        </RowList>
      </div>
    </div>
  )
}

export default AwsExam
