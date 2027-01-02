import cssTopics from '../pages/topics/cssTopics.js'
import jsBasicsTopics from '../pages/topics/jsBasicsTopics.js'
import javascriptTopics from '../pages/topics/javascriptTopics.js'
import typescriptTopics from '../pages/topics/typescriptTopics.js'
import reactTopics from '../pages/topics/reactTopics.js'
import angularTopics from '../pages/topics/angularTopics.js'
import javaTopics from '../pages/topics/javaTopics.js'
import springTopics from '../pages/topics/springTopics.js'
import pythonTopics from '../pages/topics/pythonTopics.js'
import aiMlTopics from '../pages/topics/aiMlTopics.js'
import mcqTopics from '../pages/topics/mcqTopics.js'
import genaiTopics from '../pages/topics/genaiTopics.js'
import fastapiTopics from '../pages/topics/fastapiTopics.js'
import databaseTopics from '../pages/topics/databaseTopics.js'
import gitTopics from '../pages/topics/gitTopics.js'
import dockerTopics from '../pages/topics/dockerTopics.js'
import awsTopics from '../pages/topics/awsTopics.js'
import awsStudyTopics from '../pages/topics/awsStudyTopics.js'
import awsExamTopics from '../pages/topics/awsExamTopics.js'
import { questionAnchor } from './levels.js'

// Every question page and its sub-topic lists. `prefix` matches the idPrefix the
// page uses for its anchors (the JavaScript page has two lists).
export const questionPages = [
  { title: 'MCQ Practice', path: '/mcq', lists: [{ prefix: '', topics: mcqTopics }] },
  { title: 'GenAI & RAG', path: '/genai-rag-questions', lists: [{ prefix: '', topics: genaiTopics }] },
  { title: 'CSS', path: '/css-questions', lists: [{ prefix: '', topics: cssTopics }] },
  {
    title: 'JavaScript',
    path: '/javascript',
    lists: [
      { label: 'Basics', prefix: 'b-', topics: jsBasicsTopics },
      { label: 'Interview questions', prefix: 'q-', topics: javascriptTopics },
    ],
  },
  { title: 'TypeScript', path: '/typescript-questions', lists: [{ prefix: '', topics: typescriptTopics }] },
  { title: 'React', path: '/react-questions', lists: [{ prefix: '', topics: reactTopics }] },
  { title: 'Angular', path: '/angular-questions', lists: [{ prefix: '', topics: angularTopics }] },
  { title: 'Java', path: '/java-questions', lists: [{ prefix: '', topics: javaTopics }] },
  { title: 'Spring Boot', path: '/spring-boot-questions', lists: [{ prefix: '', topics: springTopics }] },
  { title: 'Python', path: '/python-questions', lists: [{ prefix: '', topics: pythonTopics }] },
  { title: 'AI/ML', path: '/ai-ml-questions', lists: [{ prefix: '', topics: aiMlTopics }] },
  { title: 'FastAPI', path: '/fastapi-questions', lists: [{ prefix: '', topics: fastapiTopics }] },
  { title: 'Database', path: '/database-questions', lists: [{ prefix: '', topics: databaseTopics }] },
  { title: 'Git', path: '/git-questions', lists: [{ prefix: '', topics: gitTopics }] },
  { title: 'Docker', path: '/docker-questions', lists: [{ prefix: '', topics: dockerTopics }] },
  { title: 'AWS', path: '/aws-questions', lists: [{ prefix: '', topics: awsTopics }] },
  { title: 'AWS Study Guide', path: '/aws-study', lists: [{ prefix: '', topics: awsStudyTopics }] },
  { title: 'AWS Practice Test', path: '/aws-exam', lists: [{ prefix: '', topics: awsExamTopics }] },
]

export const countOf = (lists) =>
  lists.reduce((sum, list) => sum + list.topics.reduce((n, t) => n + t.questions.length, 0), 0)

// Number of questions by page path
export const counts = Object.fromEntries(questionPages.map((page) => [page.path, countOf(page.lists)]))

// Everything the home page search can find. The tests (MCQ, AWS exam) are left out:
// their questions cannot be opened one by one.
const entries = questionPages
  .filter((page) => !['/mcq', '/aws-exam'].includes(page.path))
  .flatMap((page) =>
    page.lists.flatMap(({ prefix, topics }) =>
      topics.flatMap(({ topic, questions }) =>
        questions.map((title) => ({
          title,
          path: page.path,
          place: `${page.title} · ${topic}`,
          to: `${page.path}#${prefix}${questionAnchor(title)}`,
          text: `${title} ${page.title} ${topic}`.toLowerCase(),
        }))
      )
    )
  )

// Questions with every word of the query in the question, topic or sub-topic.
// Matches in the question itself come first.
export function searchQuestions(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const inTitle = (entry) => words.every((word) => entry.title.toLowerCase().includes(word))
  const found = entries.filter((entry) => words.every((word) => entry.text.includes(word)))
  return [...found.filter(inTitle), ...found.filter((entry) => !inTitle(entry))]
}
