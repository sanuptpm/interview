import QuestionPage from '../components/QuestionPage.jsx'
import topics from './topics/genaiTopics.js'
import { questions } from './genaiQuestionsData.js'

function GenAiQuestions() {
  return (
    <QuestionPage
      title="GenAI & RAG Interview Questions"
      intro="Python examples with real output; AWS, database and LLM API outputs are written examples"
      questions={questions}
      topics={topics}
      inOrder
      language={(item) => item.lang ?? 'python'}
      tryKind={(item) => (item.run ? 'python' : null)}
    />
  )
}

export default GenAiQuestions
