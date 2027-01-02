// Every topic that has short notes.
// name: the data file pages/notes/<name>Notes.js; path: the notes page; questions: its interview page.
// lists: the sub-topic files of the interview page, pages/topics/<file>Topics.js, with the prefix of
// their anchors. Left out when it is just <name>Topics.js without a prefix.
// AWS has its own page (pages/AwsStudy.jsx), so it has no name.
export const noteTopics = [
  { name: 'css', title: 'CSS', path: '/css-notes', questions: '/css-questions' },
  { name: 'javascript', title: 'JavaScript', path: '/javascript-notes', questions: '/javascript', lists: [{ file: 'jsBasics', prefix: 'b-' }, { file: 'javascript', prefix: 'q-' }] },
  { name: 'typescript', title: 'TypeScript', path: '/typescript-notes', questions: '/typescript-questions' },
  { name: 'react', title: 'React', path: '/react-notes', questions: '/react-questions' },
  { name: 'angular', title: 'Angular', path: '/angular-notes', questions: '/angular-questions' },
  { name: 'java', title: 'Java', path: '/java-notes', questions: '/java-questions' },
  { name: 'spring', title: 'Spring Boot', path: '/spring-boot-notes', questions: '/spring-boot-questions' },
  { name: 'python', title: 'Python', path: '/python-notes', questions: '/python-questions' },
  { name: 'fastapi', title: 'FastAPI', path: '/fastapi-notes', questions: '/fastapi-questions' },
  { name: 'database', title: 'Database', path: '/database-notes', questions: '/database-questions' },
  { name: 'genai', title: 'GenAI & RAG', path: '/genai-rag-notes', questions: '/genai-rag-questions' },
  { name: 'aiMl', title: 'AI/ML', path: '/ai-ml-notes', questions: '/ai-ml-questions' },
  { title: 'AWS', path: '/aws-study', questions: '/aws-questions' },
  { name: 'git', title: 'Git', path: '/git-notes', questions: '/git-questions' },
  { name: 'docker', title: 'Docker', path: '/docker-notes', questions: '/docker-questions' },
]

// The notes page that belongs to an interview page, if there is one
export const notesPathOf = (questionsPath) => noteTopics.find((topic) => topic.questions === questionsPath)?.path

export const listsOf = (topic) => topic.lists || [{ file: topic.name, prefix: '' }]
