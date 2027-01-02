import { Link } from 'react-router-dom'
import { accentOf, lookOf } from '../lib/topicLook.js'

// The topic's icon on its own color. path: a question or notes page.
export function TopicIcon({ path }) {
  return (
    <span style={accentOf(path)} className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-(--accent-fill) text-white">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-6">
        <path d={lookOf(path).icon} />
      </svg>
    </span>
  )
}

// List with thin lines between its rows
export function RowList({ children }) {
  return <ul className="divide-y divide-slate-200">{children}</ul>
}

// One line of a list: icon, title, optional text below it and info on the right.
// look: path of the topic that gives the color and icon, when `to` is not a topic page.
export function TopicRow({ to, look = to, title, text, info }) {
  return (
    <li>
      <Link
        to={to}
        style={accentOf(look)}
        className="group flex items-center gap-4 rounded-lg px-2 py-3 hover:bg-(--accent-soft)"
      >
        <TopicIcon path={look} />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-slate-900 group-hover:text-(--accent)">{title}</span>
          {text && <span className="block text-sm text-slate-600">{text}</span>}
        </span>
        {info && <span className="shrink-0 text-sm text-slate-600">{info}</span>}
        <span aria-hidden="true" className="text-slate-400 group-hover:text-(--accent)">→</span>
      </Link>
    </li>
  )
}
