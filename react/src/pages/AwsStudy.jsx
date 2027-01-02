import { Link } from 'react-router-dom'
import HighlightText from '../components/HighlightText.jsx'
import LevelSections from '../components/LevelSections.jsx'
import { notes } from './awsStudyData.js'
import topics from './topics/awsStudyTopics.js'

function NoteTable({ text }) {
  const [head, ...rows] = text.split('\n').map((row) => row.split(' | '))
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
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

function Note({ number, title, a, table, tip }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="font-semibold text-indigo-600">{number}. {title}</h3>
      {table && <NoteTable text={table} />}
      <HighlightText title={title} text={a} className="mt-3 text-sm leading-7 whitespace-pre-line text-slate-700" />
      {tip && (
        <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">
          <strong>Exam tip: </strong>{tip}
        </p>
      )}
    </div>
  )
}

function AwsStudy() {
  return (
    <div className="p-2">
      <h1 className="text-2xl font-bold text-slate-900">AWS Cloud Practitioner Study Guide</h1>
      <p className="mt-1 text-sm text-slate-500">
        {notes.length} short notes, based on all 6 practice tests and the official AWS exam guide (CLF-C02). Read them first, then <Link to="/aws-exam" className="font-medium text-indigo-600 hover:underline">take the AWS Practice Test</Link>.
      </p>
      <LevelSections
        questions={notes}
        topics={topics}
        inOrder
        renderItem={(item, number) => <Note key={item.title} number={number} {...item} />}
      />
    </div>
  )
}

export default AwsStudy
