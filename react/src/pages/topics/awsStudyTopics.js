// Study guide sections, in page order. Made from the study guide data.
import { sections } from '../awsStudyData.js'

export default sections.map(({ topic, notes }) => ({ topic, questions: notes.map((note) => note.title) }))
