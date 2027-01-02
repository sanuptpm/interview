import CodeBlock from './CodeBlock.jsx'
import HighlightText from './HighlightText.jsx'

function NoteTable({ text }) {
  const [head, ...rows] = text.split('\n').map((row) => row.split(' | '))
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-left text-base">
        <thead className="bg-(--accent-soft) text-slate-900">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-3 py-2 font-semibold">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-slate-200 align-top">
              {row.map((cell, index) => (
                <td key={index} className={'px-3 py-2 ' + (index === 0 ? 'font-medium text-slate-900' : 'text-slate-700')}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// One short note. `a`: text, every line is its own point (can be left out with a table). Optional:
// table, table2: rows with cells split by " | ", first row is the heading (table2 comes after the text)
// code + lang, code2 + lang2: examples; tip: the yellow line, with `tipLabel` in front;
// trick: the green box, an easy way to remember the note.
// Titles must be unique on a page: highlights are saved by title.
function Note({ number, title, a, table, table2, code, lang, code2, lang2, trick, tip, tipLabel = 'Interview tip' }) {
  return (
    <div className="max-w-4xl py-8">
      <h3 className="text-lg font-bold text-slate-900"><span className="text-(--accent)">{number}.</span> {title}</h3>
      {table && <NoteTable text={table} />}
      {code && <CodeBlock code={code} language={lang} className="mt-3" />}
      {code2 && <CodeBlock code={code2} language={lang2} className="mt-3" />}
      {a && <HighlightText title={title} text={a} className="mt-3 text-base leading-8 whitespace-pre-line text-slate-800" />}
      {table2 && <NoteTable text={table2} />}
      {trick && (
        <p className="mt-3 rounded-lg bg-emerald-50 p-4 text-base leading-7 whitespace-pre-line text-emerald-950">
          <strong>Easy to remember: </strong>{trick}
        </p>
      )}
      {tip && (
        <p className="mt-3 rounded-lg bg-amber-50 p-4 text-base leading-7 text-amber-950">
          <strong>{tipLabel}: </strong>{tip}
        </p>
      )}
    </div>
  )
}

export default Note
