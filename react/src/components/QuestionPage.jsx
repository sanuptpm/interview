import { useState } from 'react'
import CodeBlock from './CodeBlock.jsx'
import HighlightText from './HighlightText.jsx'
import LevelSections from './LevelSections.jsx'
import TryIt from '../tryit/TryIt.jsx'
import TryItButton from '../tryit/TryItButton.jsx'

// Shared layout for interview question pages.
// Each question: { q, a, code, output } where output is either
// a string (shown as text) or a React element (a live demo).

// tryKind: which "Try it" editor to offer for this question (or nothing).
export function QuestionCard({ number, q, a, code, output, tryKind, language, wrapOutput }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="grid gap-x-8 gap-y-4 py-8 md:grid-cols-2">
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-7 font-bold text-slate-900">
            <span className="text-(--accent)">{number}.</span> {q}
          </h3>
          {tryKind && <TryItButton open={open} onClick={() => setOpen(!open)} />}
        </div>

        <p className="mt-3 text-sm font-semibold text-(--accent)">Answer</p>
        <HighlightText title={q} text={a} className="mt-1 max-w-prose text-base leading-7 text-slate-800" />

        <p className="mt-3 text-sm font-semibold text-(--accent)">Example</p>
        <CodeBlock code={code} language={language} className="mt-1" />
      </div>

      <div className="flex min-w-0 flex-col">
        <p className="text-sm font-semibold text-(--accent)">Output</p>
        {typeof output === 'string' ? (
          <pre
            className={`mt-1 flex-1 overflow-x-auto rounded-lg bg-emerald-50 p-3 font-mono text-sm text-emerald-800 ${wrapOutput ? 'break-words whitespace-pre-wrap' : ''
              }`}
          >
            {output}
          </pre>
        ) : (
          <div className="mt-1 flex-1 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-800">
            {output}
          </div>
        )}
      </div>

      {open && (
        <div className="min-w-0 md:col-span-2">
          <TryIt kind={tryKind} code={code} output={typeof output === 'string' ? output : undefined} />
        </div>
      )}
    </div>
  )
}

// tryKind(item) returns the editor kind for a question ('js', 'python', ...) or null.
// language: highlight.js language for the examples, or a function item => language.
// topics: sub-topic order (see src/pages/topics/).
// wrapOutput: wrap long output lines (e.g. compiler errors) instead of scrolling sideways.
// inOrder: show questions in the order of `topics`, not grouped by level.
function QuestionPage({ title, intro, questions, tryKind, language, topics, wrapOutput, inOrder }) {
  return (
    <div className="px-4 py-6 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">
        {questions.length} questions{intro ? ' · ' + intro : ''}
      </p>

      <LevelSections
        questions={questions}
        topics={topics}
        inOrder={inOrder}
        renderItem={(item, number) => (
          <QuestionCard
            key={item.q}
            number={number}
            {...item}
            tryKind={tryKind ? tryKind(item) : null}
            language={typeof language === 'function' ? language(item) : language}
            wrapOutput={wrapOutput}
          />
        )}
      />
    </div>
  )
}

export default QuestionPage
