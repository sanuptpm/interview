import QuestionPage from '../components/QuestionPage.jsx'
import topics from './topics/javaTopics.js'
import { questions } from './javaQuestionsData.js'

function JavaQuestions() {
  return (
    <QuestionPage
      title="Java Interview Questions"
      intro="Every example is a full program with its real Java 21 output. To run one, save it as Main.java, then: javac Main.java && java Main"
      questions={questions}
      topics={topics}
      language="java"
    />
  )
}

export default JavaQuestions
