import QuestionPage from '../components/QuestionPage.jsx'
import topics from './topics/springTopics.js'
import { questions } from './springQuestionsData.js'

function SpringQuestions() {
  return (
    <QuestionPage
      title="Spring Boot Interview Questions"
      intro="Real output from Spring Boot 4.2 with Java 21 (config file and terminal examples are written by hand). Imports are left out; your IDE adds them"
      questions={questions}
      topics={topics}
      language={(item) => item.lang ?? 'java'}
      wrapOutput
    />
  )
}

export default SpringQuestions
