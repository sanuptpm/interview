import { Link } from 'react-router-dom'
import LevelSections from '../components/LevelSections.jsx'
import Note from '../components/Note.jsx'
import { notes } from './awsStudyData.js'
import topics from './topics/awsStudyTopics.js'

function AwsStudy() {
  return (
    <div className="px-4 py-6 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">AWS Cloud Practitioner Study Guide</h1>
      <p className="mt-2 max-w-prose text-slate-600">
        {notes.length} short notes with easy memory tricks, based on all 6 practice tests and the official AWS exam guide (CLF-C02). Read them first, then <Link to="/aws-exam" className="font-medium text-(--accent) hover:underline">take the AWS Practice Test</Link>.
      </p>
      <LevelSections
        questions={notes}
        topics={topics}
        inOrder
        renderItem={(item, number) => <Note key={item.title} number={number} tipLabel="Exam tip" {...item} />}
      />
    </div>
  )
}

export default AwsStudy
